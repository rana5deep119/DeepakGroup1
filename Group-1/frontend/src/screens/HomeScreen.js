import React, { useEffect, useState } from "react";
import { FlatList, View, Text, StyleSheet } from "react-native";
import api from "../api/axios";
import ProductCard from "../../components/ProductCard";

export default function HomeScreen() {
  const [products, setProducts] = useState([]);
 
  useEffect(() => {
    api.get("/products").then(res => {
      setProducts(res.data.data.products);
    });
  },[]);

  return (
      <View style={styles.container}>
          <Text style={styles.subHeading}>
            Hello Bro !! Welcome To My Ecommmerce App 
          </Text>
      <FlatList
      data={products}
      numColumns={2}
      keyExtractor={(item)=>item._id}
      renderItem={({ item })=><ProductCard product={item}/>}
      />
      </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:"#f8f8f8",
    paddingHorizontal:12,
    paddingTop:16,
  },
  subHeading: {
    fontSize: 14,
    color: "gray",
    marginBottom:12,
  },
  list: {
    paddingBottom:20,
  },
});
