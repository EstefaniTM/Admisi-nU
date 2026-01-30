import React from "react";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Menú" }} />
      <Stack.Screen name="postulantes" options={{ title: "postulantes" }} />
      <Stack.Screen name="math-trapecio" options={{ title: "Math 1" }} />
      <Stack.Screen name="math-total" options={{ title: "Math 2" }} />
    </Stack>
  );
}