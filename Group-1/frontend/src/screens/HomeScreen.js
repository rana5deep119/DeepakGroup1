import React, { useEffect, useState } from "react";
import { FlatList, View, Text, StyleSheet, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import api from "../api/axios";
import ProductCard from "../../components/ProductCard";

export default function HomeScreen() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products").then(res => {
      setProducts(res.data.data.products);
    });
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Hello Bro !!</Text>
          <Text style={styles.appName}>Ecommerce-STORE <Text style={styles.dot}>.</Text></Text>
        </View>
        
      </View>

      <View style={styles.banner}>
        <Text style={styles.bannerText}>New Collection</Text>
        <Text style={styles.bannerSubText}>Get the best products here</Text>
      </View>

      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.itemWrapper}>
            <ProductCard product={item} />
          </View>
        )}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listPadding}
        showsVerticalScrollIndicator={false}
      />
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
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    marginBottom: 20,
  },
  welcomeText: {
    color: "#94A3B8", 
    fontSize: 14,
    fontWeight: "500",
  },
  appName: {
    color: "#FFFFFF", 
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: -1,
  },
  dot: {
    color: "#F59E0B", 
  },
  
  banner: {
    marginHorizontal: 10,
    padding: 20,
    backgroundColor: "#1E293B",
    borderRadius: 15,
    marginBottom: 25,
    borderLeftWidth: 4,
    borderLeftColor: "#F59E0B",
  },
  bannerText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "700",
  },
  bannerSubText: {
    color: "#94A3B8",
    fontSize: 13,
    marginTop: 2,
  },
  listPadding: {
    paddingHorizontal: 15,
    paddingBottom: 30,
  },
  row: {
    justifyContent: "space-between",
  },
  itemWrapper: {
    flex: 0.48,
    marginBottom: 15,
  },
});