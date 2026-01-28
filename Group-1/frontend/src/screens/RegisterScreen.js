import React, { useState } from "react";
import { View, TextInput, Text, TouchableOpacity, StyleSheet } from "react-native";
import api from "../api/axios";

export default function RegisterScreen({ navigation }) {
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const register = async () => {
    await api.post("/auth/register", data);
    navigation.navigate("Login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <TextInput style={styles.input} placeholder="First Name"
        onChangeText={(v) => setData({ ...data, firstName: v })} />
      <TextInput style={styles.input} placeholder="Last Name"
        onChangeText={(v) => setData({ ...data, lastName: v })} />
      <TextInput style={styles.input} placeholder="Email"
        onChangeText={(v) => setData({ ...data, email: v })} />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry
        onChangeText={(v) => setData({ ...data, password: v })} />

      <TouchableOpacity style={styles.btn} onPress={register}>
        <Text style={styles.btnText}>Register</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 24, textAlign: "center", marginBottom: 30 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  btn: {
    backgroundColor: "#6C4BFF",
    padding: 15,
    borderRadius: 8,
  },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});
