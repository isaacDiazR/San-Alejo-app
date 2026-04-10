import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { obtenerContenedores, eliminarContenedor } from '../database/database';

export default function ListaContenedores({ navigation }) {
  const [contenedores, setContenedores] = useState([]);

  const cargarContenedores = async () => {
    try {
      const data = await obtenerContenedores();
      setContenedores(data);
    } catch (error) {
      console.error('Error al cargar contenedores:', error);
      Alert.alert('Error', 'No se pudieron cargar los contenedores');
    }
  };

  useFocusEffect(
    useCallback(() => {
      cargarContenedores();
    }, [])
  );

  const confirmarEliminacion = (id, nombre) => {
    Alert.alert(
      'Confirmar eliminación',
      `¿Estás seguro de eliminar "${nombre}" y todos sus objetos?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              await eliminarContenedor(id);
              cargarContenedores();
            } catch (error) {
              Alert.alert('Error', 'No se pudo eliminar el contenedor');
            }
          },
        },
      ]
    );
  };

  const renderContenedor = ({ item }) => (
    <View style={styles.contenedorCard}>
      <TouchableOpacity
        style={styles.contenedorInfo}
        onPress={() => navigation.navigate('DetalleContenedor', { id: item.id })}
      >
        <Text style={styles.contenedorNombre}>{item.nombre}</Text>
        <Text style={styles.contenedorDescripcion}>{item.descripcion}</Text>
        <Text style={styles.contenedorUbicacion}>📍 {item.ubicacion}</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.btnEliminar}
        onPress={() => confirmarEliminacion(item.id, item.nombre)}
      >
        <Text style={styles.btnEliminarTexto}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {contenedores.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            No hay contenedores. Agrega tu primera caja, maleta o cajón.
          </Text>
        </View>
      ) : (
        <FlatList
          data={contenedores}
          renderItem={renderContenedor}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.lista}
        />
      )}

      <TouchableOpacity
        style={styles.btnAgregar}
        onPress={() => navigation.navigate('FormContenedor')}
      >
        <Text style={styles.btnAgregarTexto}>+ Agregar Contenedor</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  lista: {
    padding: 16,
  },
  contenedorCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  contenedorInfo: {
    flex: 1,
  },
  contenedorNombre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  contenedorDescripcion: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  contenedorUbicacion: {
    fontSize: 12,
    color: '#999',
  },
  btnEliminar: {
    padding: 8,
    marginLeft: 8,
  },
  btnEliminarTexto: {
    fontSize: 24,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
  btnAgregar: {
    backgroundColor: '#007AFF',
    padding: 16,
    margin: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  btnAgregarTexto: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
