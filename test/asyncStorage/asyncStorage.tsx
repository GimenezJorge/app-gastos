import Button from "@/components/Button/Button";
import { BtnVariant } from "@/constants/enums";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";

export default function AuthManager() {
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const fakeToken = "abc123-mi-token-de-sesion";
      await AsyncStorage.setItem("userToken", fakeToken);
      setToken(fakeToken);
      console.log("✅ Token guardado:", fakeToken);
    } catch (error) {
      console.error("❌ Error al guardar token:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadToken = async () => {
    const storedToken = await AsyncStorage.getItem("userToken");
    if (storedToken) setToken(storedToken);
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("userToken");
    setToken(null);
  };

  useEffect(() => {
    loadToken();
  }, []);

  return (
    <View style={{ marginVertical: 20 }}>
      <Button
        title="Login (guardar token)"
        variant={BtnVariant.PRIMARY}
        onPress={handleLogin}
        isLoading={loading}
        disabled={!!token}
      />

      <Button
        title="Logout (borrar token)"
        variant={BtnVariant.SECONDARY}
        onPress={handleLogout}
        disabled={!token}
      />

      {token ? (
        <Text style={{ marginTop: 10, color: "green" }}>Token: {token}</Text>
      ) : (
        <Text style={{ marginTop: 10, color: "red" }}>No hay token guardado</Text>
      )}
    </View>
  );
}
