"""Kostensensoren aus langfristigen Energie-Statistiken."""
from datetime import timedelta
import calendar
import logging
from homeassistant.components.recorder import get_instance
from homeassistant.components.recorder.statistics import statistics_during_period
from homeassistant.components.sensor import SensorEntity
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, CoordinatorEntity, UpdateFailed
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.util import dt as dt_util
from .calculations import calculate

_LOGGER = logging.getLogger(__name__)
DOMAIN = "stromkosten_manager"
SENSORS = {"consumption": ("Monatsverbrauch", "kWh"), "usage": ("Verbrauchskosten", "€"), "total": ("Monatskosten", "€"), "payment": ("Abschlag", "€"), "base": ("Grundpreis", "€"), "remaining": ("Verbleibender Abschlag", "€"), "remaining_kwh": ("Noch verfügbare Energie", "kWh"), "forecast": ("Monatsprognose", "€"), "year_total": ("Jahreskosten seit Januar", "€"), "year_balance": ("Jahressaldo seit Januar", "€")}

async def async_setup_entry(hass, entry, async_add_entities):
    config = {**entry.data, **entry.options}
    meter = config["meter"]
    async def update():
        now = dt_util.now()
        month = now.replace(day=1,hour=0,minute=0,second=0,microsecond=0)
        year = month.replace(month=1)
        try:
            stats = await get_instance(hass).async_add_executor_job(statistics_during_period, hass, dt_util.as_utc(year), dt_util.as_utc(now), {meter}, "month", {"energy":"kWh"}, {"change"})
            changes = {}
            for row in stats.get(meter, []):
                if row.get("change") is not None:
                    date = dt_util.as_local(dt_util.utc_from_timestamp(row["start"]))
                    changes[date.month] = float(row["change"])
            fraction = ((now.day-1)+(now.hour+now.minute/60)/24)/calendar.monthrange(now.year,now.month)[1]
            values = {key: None for key in SENSORS}
            values.update(payment=config["payment"], base=config["base"])
            if now.month in changes and changes[now.month] >= 0:
                values.update(calculate(changes[now.month],config["payment"],config["base"],config["price"],fraction))
            if all(m in changes and changes[m] >= 0 for m in range(1,now.month+1)):
                total = sum(changes[m] for m in range(1,now.month+1))*config["price"]+now.month*config["base"]
                values.update(year_total=total,year_balance=now.month*config["payment"]-total)
            return values
        except Exception as exc:
            raise UpdateFailed(f"Energiestatistik konnte nicht gelesen werden: {exc}") from exc
    coordinator = DataUpdateCoordinator(hass,_LOGGER,name=DOMAIN,update_method=update,update_interval=timedelta(minutes=10))
    await coordinator.async_config_entry_first_refresh()
    async_add_entities([CostSensor(coordinator, entry, key, name, unit) for key,(name,unit) in SENSORS.items()])

class CostSensor(CoordinatorEntity, SensorEntity):
    _attr_has_entity_name = True
    def __init__(self, coordinator, entry, key, name, unit):
        super().__init__(coordinator)
        self.key = key
        self._attr_name = name
        self._attr_unique_id = f"{entry.entry_id}_{key}"
        self._attr_native_unit_of_measurement = unit
        self._attr_icon = "mdi:lightning-bolt" if unit == "kWh" else "mdi:cash"
        self._attr_device_info = DeviceInfo(identifiers={(DOMAIN,entry.entry_id)},name=entry.title,manufacturer="Stromkosten Manager")
    @property
    def native_value(self):
        value = self.coordinator.data.get(self.key)
        return round(value,2) if value is not None else None
