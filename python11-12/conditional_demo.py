"""conditional_demo.py

Real-time business examples using Python conditional statements.
This file demonstrates how companies use if/elif/else logic for
employee rewards, order processing, access control, and inventory.
"""


def evaluate_employee_bonus(performance_rating, years_at_company):
    """Return bonus percentage based on performance and tenure."""
    if performance_rating >= 4.7 and years_at_company >= 3:
        return 0.20, "Excellent performance and loyal employee."
    elif performance_rating >= 4.0:
        return 0.12, "Strong performance bonus."
    elif performance_rating >= 3.0:
        return 0.05, "Meets expectations."
    else:
        return 0.0, "No bonus this quarter; focus on improvement."


def process_order_status(order_amount, stock_available, customer_type):
    """Decide order handling based on order details and customer priority."""
    if stock_available is False:
        return "Backorder", "Notify customer and restock item."

    if customer_type == "enterprise":
        if order_amount >= 10000:
            return "Priority fulfillment", "Assign expedited warehouse team."
            return "Standard fulfillment", "Keep customer updated."
    elif customer_type == "retail":
        if order_amount >= 500:
            return "Free shipping", "Apply free shipping promotion."
        return "Standard shipping", "Regular shipping applies."
    else:
        return "Review required", "Check customer account and order details."


def get_access_level(role, department):
    """Return access rights used in internal company systems."""
    if role == "admin":
        return "Full access"
    elif role == "manager":
        if department in ["sales", "operations"]:
            return "Manager access with reporting rights"
        return "Manager access"
    elif role == "staff":
        if department == "finance":
            return "Staff access with finance restrictions"
        return "Staff access"
    else:
        return "Guest access"


def calculate_shipping_cost(weight_kg, destination_zone, is_express=False):
    """Calculate shipping cost with common business conditionals."""
    if weight_kg <= 0:
        return 0.0

    base_cost = 5.0
    if destination_zone == "local":
        rate = 1.0
    elif destination_zone == "national":
        rate = 1.5
    elif destination_zone == "international":
        rate = 2.5
    else:
        rate = 2.0

    cost = base_cost + (weight_kg * rate)
    if is_express:
        cost *= 1.4

    if cost > 50:
        return round(cost * 0.95, 2)  # volume discount for bigger shipments
    return round(cost, 2)


def check_inventory_reorder(current_stock, reorder_threshold, pending_orders):
    """Decide whether to reorder inventory based on stock and commitments."""
    if current_stock <= 0:
        return "Reorder immediately", "Stockout risk is high."
    elif current_stock <= reorder_threshold:
        if pending_orders > 10:
            return "Reorder immediately", "High pending demand."
        return "Reorder soon", "Keep an eye on inventory levels."
    else:
        return "Stock level healthy", "No reorder needed now."


def run_demo():
    print("--- Company Conditional Logic Demo ---")

    bonus_amount, bonus_message = evaluate_employee_bonus(4.8, 5)
    print(f"Employee bonus: {bonus_amount*100:.0f}% - {bonus_message}")

    status, order_note = process_order_status(order_amount=12000, stock_available=True, customer_type="enterprise")
    print(f"Order status: {status} - {order_note}")

    access = get_access_level(role="manager", department="sales")
    print(f"Access level: {access}")

    shipping = calculate_shipping_cost(weight_kg=18, destination_zone="international", is_express=True)
    print(f"Shipping cost: ${shipping}")

    inventory_status, inventory_note = check_inventory_reorder(current_stock=8, reorder_threshold=10, pending_orders=12)
    print(f"Inventory: {inventory_status} - {inventory_note}")


if __name__ == "__main__":
    run_demo()
