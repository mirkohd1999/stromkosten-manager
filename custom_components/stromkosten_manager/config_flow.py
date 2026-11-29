"""Grafische Einrichtung und Tarifänderungen."""
import voluptuous as vol
from homeassistant import config_entries
from homeassistant.core import callback
from homeassistant.helpers import selector

DOMAIN = "stromkosten_manager"

def schema(data):
    return vol.Schema({
        vol.Required("meter", default=data.get("meter", vol.UNDEFINED)): selector.EntitySelector(selector.EntitySelectorConfig(domain="sensor", device_class="energy")),
        **{vol.Required(key, default=data.get(key, default)): selector.NumberSelector(selector.NumberSelectorConfig(min=0, max=maximum, step=step, mode=selector.NumberSelectorMode.BOX, unit_of_measurement=unit)) for key, default, maximum, step, unit in [("payment",120,100000,.01,"€"),("base",12.5,10000,.01,"€"),("price",.32,100,.0001,"€/kWh")]}
    })

def valid(hass, data):
    state = hass.states.get(data["meter"])
    return state is not None and state.attributes.get("unit_of_measurement") in ("kWh", "Wh", "MWh") and state.attributes.get("state_class") in ("total_increasing", "total")

class StromkostenFlow(config_entries.ConfigFlow, domain=DOMAIN):
    VERSION = 1
    async def async_step_user(self, user_input=None):
        errors = {}
        if user_input is not None:
            if valid(self.hass, user_input):
                await self.async_set_unique_id(user_input["meter"])
                self._abort_if_unique_id_configured()
                return self.async_create_entry(title="Stromkosten Manager", data=user_input)
            errors["meter"] = "invalid_meter"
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
            if valid(self.hass, user_input) and user_input["meter"] == data["meter"]:
                return self.async_create_entry(title="", data=user_input)
            errors["meter"] = "invalid_change"
        return self.async_show_form(step_id="init", data_schema=schema(user_input or data), errors=errors)
