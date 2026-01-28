import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function ProductCard({ product }) {
   
  const navigation = useNavigation();

  return (

    <TouchableOpacity
     style={styles.card}
      onPress={() =>
        navigation.navigate("ProductDetails", { id: product._id })
      }>

    
      <Image source={{ uri: product.thumbnail }} style={styles.image} />
      <Text numberOfLines={1}>{product.title}</Text>
      <Text style={styles.price}>${product.price}</Text>
    
    </TouchableOpacity>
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
