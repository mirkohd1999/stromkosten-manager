"""Reine Kostenrechnung."""
def calculate(kwh, payment, base, price, elapsed_fraction):
    usage = kwh * price
    total = usage + base
    return {"consumption": kwh, "usage": usage, "total": total,
            "payment": payment, "base": base, "remaining": payment-total,
            "remaining_kwh": max(0, (payment-total)/price) if price else None,
            "forecast": usage / elapsed_fraction + base if elapsed_fraction > 0 else None}
