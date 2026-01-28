import React, { useContext } from "react";
import { View, Text, Button } from "react-native";
import { CartContext } from "../context/CartContext";
import api from "../api/axios";

export default function CartScreen() {
  const { cart, clearCart } = useContext(CartContext);

  const placeOrder = async () => {
    await api.post("/orders", {
      products: cart.map(item => ({
        productId: item._id,
        quantity: item.quantity,
      })),
      paymentMethod: "cash_on_delivery",
      shippingAddress: {
        address: "Test Street",
        city: "Test City",
        state: "TS",
        postalCode: "12345",
        country: "India",
      },
    });
    clearCart();
  };

  return (
    <View style={{ padding: 20 }}>
      {cart.map(item => (
        <Text key={item._id}>{item.title}</Text>
      ))}
      <Button title="Place Order" onPress={placeOrder} />
    </View>
  );
}
