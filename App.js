import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { initDatabase, cargarDatosPrueba } from './database/database';

// Screens
import ListaContenedores from './screens/ListaContenedores';
import FormContenedor from './screens/FormContenedor';
import DetalleContenedor from './screens/DetalleContenedor';
import FormObjeto from './screens/FormObjeto';

const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => {
    // Inicializar base de datos al iniciar la app
    const setup = async () => {
      try {
        await initDatabase();
        // Cargar datos de prueba si es la primera vez
        await cargarDatosPrueba();
      } catch (error) {
        console.error('Error al inicializar la app:', error);
      }
    };
    
    setup();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="ListaContenedores"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="ListaContenedores"
          component={ListaContenedores}
          options={{ title: 'San Alejo - Mis Contenedores' }}
        />
        <Stack.Screen
          name="FormContenedor"
          component={FormContenedor}
          options={{ title: 'Nuevo Contenedor' }}
        />
        <Stack.Screen
          name="DetalleContenedor"
          component={DetalleContenedor}
          options={{ title: 'Detalle del Contenedor' }}
        />
        <Stack.Screen
          name="FormObjeto"
          component={FormObjeto}
          options={{ title: 'Nuevo Objeto' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
