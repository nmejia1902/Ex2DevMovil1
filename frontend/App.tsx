import React from "react"
import { NavigationContainer } from "@react-navigation/native"
import { createStackNavigator } from "@react-navigation/stack"

import Home from "./pantallas/Home"
import Listado from "./pantallas/Listado"
import Detalle from "./pantallas/Detalle"
import { ProductoProvider } from "./contex/ProductoContext"

const Stack = createStackNavigator()

function App() {
  return (
    <ProductoProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="home" component={Home} />
          <Stack.Screen name="listado" component={Listado} />
          <Stack.Screen name="detalle" component={Detalle} />
        </Stack.Navigator>
      </NavigationContainer>
    </ProductoProvider>
  )
}

export default App 