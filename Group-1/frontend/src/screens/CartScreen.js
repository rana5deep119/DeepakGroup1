

import React, { useContext } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CartContext } from "../context/CartContext";
import api from "../api/axios";

export default function CartScreen() {
  const { cart, clearCart } = useContext(CartContext);

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);

  const placeOrder = async () => {
    try {
      if (cart.length === 0) {
        alert("Cart is empty");
        return;
      }
      await api.post("/orders", {
        products: cart.map(item => ({
          product: item._id,
          quantity: item.quantity || 1,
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
      alert("Order placed successfully!");
    } catch (error) {
      alert("Order failed.");
      console.log("Order error:", error.response?.data || error.message);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.cartItem}>
      <View>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemPrice}>${item.price}</Text>
      </View>
      <View style={styles.quantityBadge}>
        <Text style={styles.quantityText}>{item.quantity || 1}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Cart</Text>
        <TouchableOpacity onPress={clearCart}>
          <Text style={styles.clearText}>Clear All</Text>
        </TouchableOpacity>
      </View>

      {cart.length > 0 ? (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item) => item._id}
            renderItem={renderItem}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />

          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>${totalPrice.toFixed(2)}</Text>
            </View>
            
            <TouchableOpacity style={styles.orderButton} onPress={placeOrder}>
              <Text style={styles.orderButtonText}>Confirm Order</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No items in cart</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    alignItems: 'flex-end',
  },
  headerTitle: {
    color: "#FFF",
    fontSize: 32,
    fontWeight: "900",
  },
  clearText: {
    color: "#F59E0B",
    fontSize: 14,
    fontWeight: "600",
    paddingBottom: 5,
  },
  list: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  cartItem: {
    backgroundColor: "#1E293B",
    padding: 20,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  itemTitle: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700",
  },
  itemPrice: {
    color: "#94A3B8",
    fontSize: 14,
    marginTop: 4,
  },
  quantityBadge: {
    backgroundColor: "#334155",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  quantityText: {
    color: "#F59E0B",
    fontSize: 14,
    fontWeight: "bold",
  },
  footer: {
    backgroundColor: "#1E293B",
    padding: 30,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  totalLabel: {
    color: "#94A3B8",
    fontSize: 16,
    fontWeight: "500",
  },
  totalValue: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "800",
  },
  orderButton: {
    backgroundColor: "#F59E0B",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
  },
  orderButtonText: {
    color: "#0F172A",
    fontSize: 18,
    fontWeight: "800",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: "#475569",
    fontSize: 16,
  },
});