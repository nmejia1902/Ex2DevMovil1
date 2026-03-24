import React, { useContext } from "react"; 
import { View, Text, Image, Button } from "react-native"; 
import { ProductoContext } from "../contex/ProductoContext"; 

export default function Detalle({ navigation }: any) { 
const { productoSeleccionado, eliminarProducto } = useContext( 
ProductoContext 
); 
if (!productoSeleccionado) return null; 
  return (
    <View style={{ padding: 20 }}>
      <Text>{productoSeleccionado.nombre}</Text>
      <Text>{productoSeleccionado.descripcion}</Text>
      <Text>{productoSeleccionado.precio}</Text>
      <Image
        source={{ uri: productoSeleccionado.foto }}
        style={{ width: 200, height: 200 }}
      />
      <Button
        title="eliminar"
        onPress={() => {
          eliminarProducto(productoSeleccionado.id);
          navigation.goBack();
        }}
      />
    </View>
  );
} 