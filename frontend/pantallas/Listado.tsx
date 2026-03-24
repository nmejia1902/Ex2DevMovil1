import React, { useContext } from "react";
import { View, Text, Button } from "react-native";
import { ProductoContext } from "../contex/ProductoContext";

export default function Listado({ navigation }: any) {
  const { productos, setProductoSeleccionado } = useContext(ProductoContext);

  return (
    <View>
      {productos.map((item: any) => (
        <View key={item.id} style={{ margin: 10 }}>
          <Text>{item.nombre} - {item.precio}</Text>
          <Button
            title="ver"
            onPress={() => {
              setProductoSeleccionado(item);
              navigation.navigate("detalle");
            }}
          />
        </View>
      ))}
    </View>
  );
} 