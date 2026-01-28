import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import api from "../api/axios";

export default function OrdersScreen() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/orders").then(res => {
      setOrders(res.data.data.orders);
    });
  }, []);

  return (
    <View style={{ padding: 20 }}>
      {orders.map(order => (
        <Text key={order._id}>
          Order #{order._id} - {order.status}
        </Text>
      ))}
    </View>
  );
}
