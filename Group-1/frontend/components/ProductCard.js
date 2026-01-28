import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function ProductCard({ product }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} />
      <Text numberOfLines={1}>{product.title}</Text>
      <Text style={styles.price}>${product.price}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 10,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
  },
  image: {
    height: 120,
    resizeMode: "contain",
  },
  price: {
    fontWeight: "bold",
  },
});
