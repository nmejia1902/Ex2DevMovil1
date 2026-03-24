import React, { createContext, useState, useEffect } from "react" 
import axios from "axios" 

export const ProductoContext = createContext<any>(null); 

export const ProductoProvider = ({ children }: any) => { 

const [productos, setProductos] = useState<any[]>([]); 
const [productoSeleccionado, setProductoSeleccionado] = useState<any>(null); 

const API = "http://192.168.40.9:3000"; 

const obtenerProductos = async () => { 
const res = await axios.get(`${API}/productos`) 
setProductos(res.data); 
} 

const crearProducto = async(data:any) => { 
await axios.post(`${API}/productos`, data) 
obtenerProductos() 
} 

const eliminarProducto = async(id:number) => { 
await axios.delete(`${API}/items/${id}`) 
obtenerProductos() 
} 

useEffect(() => { 
obtenerProductos() 
}, []) 

    return (
        <ProductoContext.Provider value={{ productos, productoSeleccionado, setProductoSeleccionado, crearProducto, eliminarProducto }}>
            {children}
        </ProductoContext.Provider>
    );
} 