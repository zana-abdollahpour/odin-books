"use client";

import { useState, useEffect } from "react";

import { SubscriptionOrder } from "../_types";

export function useOrders() {
  const [orders, setOrders] = useState<SubscriptionOrder[]>([]);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const response = await fetch("/api/subscription/orders");
        if (response.ok) {
          const data = await response.json();
          setOrders(data);
        }
      } catch (error) {
        console.error("Failed to fetch Order data:", error);
      }
    }

    fetchOrders();
  }, []);

  return { orders };
}
