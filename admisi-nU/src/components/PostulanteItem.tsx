import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import type { postulante } from "../types/postulante";

export default function PostulanteItem(props: {
  item: postulante;
  onPress: () => void;
}) {
  const { item, onPress } = props;

  return (
    <TouchableOpacity onPress={onPress} style={styles.card} activeOpacity={0.85}>
      <Image
        source={{
          uri: item.imagen || "https://via.placeholder.com/120x120?text=No+Image",
        }}
        style={styles.img}
      />

      <View style={{ flex: 1 }}>
        <Text style={styles.title} numberOfLines={1}>{item.nombre}{item.apellido}</Text>

        <Text style={styles.meta} numberOfLines={1}>
          {item.email}
        </Text>

        <View></View>

        
          

        </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: 12,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,.10)",
    backgroundColor: "white",
  },
  img: { width: 74, height: 74, borderRadius: 12, backgroundColor: "#eee" },
  title: { fontWeight: "900", fontSize: 16 },
  meta: { color: "#666", marginTop: 2 },
  row: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 8 },
  price: { fontWeight: "900", fontSize: 16 },
  badge: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999 },
  badgeOk: { backgroundColor: "rgba(46, 125, 50, .12)" },
  badgeOff: { backgroundColor: "rgba(0, 0, 0, .08)" },
  badgeText: { fontSize: 12, fontWeight: "800" },
});