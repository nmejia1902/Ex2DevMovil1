import React, { useContext, useState } from "react"; import { View, TextInput, Button, Text, Image, Alert } from "react-native"; import * as ImagePicker from "expo-image-picker"; import { ProductoContext } from "../contex/ProductoContext";

export default function Home({ navigation }: any) { 

const { crearProducto } = useContext(ProductoContext); 

const [nombre, setNombre] = useState(""); 
const [descripcion, setDescripcion] = useState(""); 
const [precio, setPrecio] = useState(""); 
const [estado, setEstado] = useState("disponible"); 
const [categoria, setCategoria] = useState(""); 
const [foto, setFoto] = useState(""); 

const seleccionarImagen = async () => { 
try { 
const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync(); 

if (!permiso.granted) { 
Alert.alert("permiso requerido"); 
return; 
} 

      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 1,
      });

      if (!res.canceled) {
        setFoto(res.assets[0].uri);
      }
    } catch (error) {
      console.log("error imagen:", error);
    }
  };

  const guardar = async () => {
    if (!nombre || !descripcion || !precio || !categoria) {
      Alert.alert("campos obligatorios");
      return;
    }

    try {
      await crearProducto({
        nombre,
        descripcion,
        precio: Number(precio),
        estado,
        categoria,
        foto,
      });
      Alert.alert("producto guardado");

      setNombre("");
      setDescripcion("");
      setPrecio("");
      setEstado("disponible");
      setCategoria("");
      setFoto("");

      // ir a listado 
      navigation.navigate("listado");
    } catch (error) {
      console.log("error:", error);
      Alert.alert("error al guardar");
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18, marginBottom: 10 }}> crear producto </Text>
      <TextInput
        placeholder="nombre"
        value={nombre}
        onChangeText={setNombre}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />
      <TextInput
        placeholder="descripcion"
        value={descripcion}
        onChangeText={setDescripcion}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />
      <TextInput
        placeholder="precio"
        value={precio}
        onChangeText={setPrecio}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />
      <TextInput
        placeholder="estado (disponible/no disponible)"
        value={estado}
        onChangeText={setEstado}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />
      <TextInput
        placeholder="categoria"
        value={categoria}
        onChangeText={setCategoria}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />
      <Button title="seleccionar imagen" onPress={seleccionarImagen} />
      {foto !== "" && (
        <Image source={{ uri: foto }} style={{ width: 120, height: 120, marginTop: 10 }} />
      )}
      <View style={{ marginTop: 20 }}>
        <Button title="guardar" onPress={guardar} />
      </View>
      <View style={{ marginTop: 10 }}>
        <Button
          title="ver lista"
          onPress={() => navigation.navigate("listado")}
        />
      </View>
    </View>
  );
} 