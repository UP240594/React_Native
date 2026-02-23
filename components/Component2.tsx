import { StyleSheet, Text, View } from "react-native";

interface Tipos {
  nombre: string;
  precio: number;
}

export function TarjetaProducto({ nombre, precio }: Tipos) {
  return (
    <View>
      <Text style={style.text}>
        {nombre} , {precio}
      </Text>
    </View>
  );
}

const style = StyleSheet.create({
  text: {
    color: "rgba(240, 8, 143, 0.79)",
    fontSize: 40,
    fontWeight: "bold",
  },
});
