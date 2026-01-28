import React, { useEffect, useState } from "react";
import { View, Text, Image, Button } from "react-native";
import api from "../api/axios";

export default function ProductDetailsScreen({ route }) {
  const { id } = route.params;
  const [product, setProduct] = useState(null);

  useEffect(() => {
    api.get(`/products/${id}`).then(res => {
      setProduct(res.data.data);
    });
  },[]);

  if (!product) return null;

  return (
    <View style={{ padding: 20 }}>
      <Image source={{ uri: product.thumbnail }} style={{ height: 200 }} />
      <Text style={{ fontSize: 22 }}>{product.title}</Text>
      <Text>${product.price}</Text>
      <Text>{product.description}</Text>
      <Button title="Add to Cart" considered disabled />
    </View>
  );
}
