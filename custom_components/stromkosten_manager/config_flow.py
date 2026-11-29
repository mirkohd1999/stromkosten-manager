"""Stromkosten Manager – Konfiguration."""
import math
try:
    import probatio as vol
except ImportError:
    import voluptuous as vol
from homeassistant import config_entries
from homeassistant.core import callback
from homeassistant.helpers import selector

DOMAIN = "stromkosten_manager"

def schema(data, include_meter=True):
    fields = {}
    if include_meter:
        meter_key = vol.Required("meter", default=data["meter"]) if "meter" in data else vol.Required("meter")
        fields[meter_key] = selector.EntitySelector(
            selector.EntitySelectorConfig(domain="sensor")
        )
    for key, default, maximum, step, unit in (
        ("payment", 120.0, 100000, 0.01, "€"),
        ("base", 12.5, 10000, 0.01, "€"),
        ("price", 0.32, 100, 0.0001, "€/kWh"),
    ):
        fields[vol.Required(key, default=data.get(key, default))] = selector.NumberSelector(
            selector.NumberSelectorConfig(min=0, max=maximum, step=step, mode=selector.NumberSelectorMode.BOX, unit_of_measurement=unit)
        )
    return vol.Schema(fields)

def valid(hass, data):
    state = hass.states.get(data["meter"])
    return state is not None and state.attributes.get("unit_of_measurement") in ("kWh", "Wh", "MWh") and state.attributes.get("state_class") in ("total_increasing", "total")

def valid_prices(data):
    return all(math.isfinite(float(data[k])) and float(data[k]) >= 0 for k in ("payment", "base", "price"))

class StromkostenFlow(config_entries.ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def async_step_user(self, user_input=None):
        errors = {}
        if user_input is not None:
            if not valid(self.hass, user_input):
                errors["meter"] = "invalid_meter"
            elif not valid_prices(user_input):
                errors["base"] = "invalid_price"
            else:
                await self.async_set_unique_id(user_input["meter"])
                self._abort_if_unique_id_configured()
                return self.async_create_entry(title="Stromkosten Manager", data=user_input)
        return self.async_show_form(step_id="user", data_schema=schema(user_input or {}), errors=errors)

    @staticmethod
    @callback
    def async_get_options_flow(config_entry):
        return TariffOptions()

class TariffOptions(config_entries.OptionsFlow):
    async def async_step_init(self, user_input=None):
        data = {**self.config_entry.data, **self.config_entry.options}
        errors = {}
        if user_input is not None:
            if valid_prices(user_input):
                return self.async_create_entry(title="", data=user_input)
            errors["base"] = "invalid_price"
        return self.async_show_form(step_id="init", data_schema=schema(user_input or data, include_meter=False), errors=errors)
