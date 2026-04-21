import { SubscriptionOrder } from "../_types";

interface OrdersHistoryProps {
  orders: SubscriptionOrder[];
}

export function OrdersHistory({ orders }: OrdersHistoryProps) {
  if (orders.length === 0) return null;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
      <h2 className="mb-6 text-2xl font-bold text-gray-900">
        Subscription History
      </h2>
      <div className="space-y-4">
        {orders.slice(0, 5).map((order) => (
          <div
            key={order.id}
            className="flex items-center justify-between rounded-lg border border-gray-200 p-4"
          >
            <div>
              <p className="font-semibold text-gray-900">
                {order.planType} Plan
              </p>
              <p className="text-sm text-gray-600">
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-gray-900">${order.amount}</p>
              <span
                className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                  order.orderStatus === "APPROVED"
                    ? "bg-green-100 text-green-700"
                    : order.orderStatus === "PENDING"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                }`}
              >
                {order.orderStatus}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
