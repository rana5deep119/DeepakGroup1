import React, { useContext } from "react";
import AuthNavigator from "./AuthNavigator";
import MainStackNavigator from "./MainStackNavigator";
import { AuthContext } from "../context/AuthContext";

export default function RootNavigator() {
  const { user, loading} = useContext(AuthContext);

  if (loading) return null;

   return user ?<MainStackNavigator/> : <AuthNavigator/>;
}
