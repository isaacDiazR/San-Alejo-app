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
import {
  obtenerContenedor,
  obtenerObjetosPorContenedor,
  eliminarObjeto,
} from '../database/database';

export default function DetalleContenedor({ route, navigation }) {
  const { id } = route.params;
  const [contenedor, setContenedor] = useState(null);
  const [objetos, setObjetos] = useState([]);

  const cargarDatos = async () => {
    try {
      const cont = await obtenerContenedor(id);
      const objs = await obtenerObjetosPorContenedor(id);
      setContenedor(cont);
      setObjetos(objs);
    } catch (error) {
      console.error('Error al cargar datos:', error);
      Alert.alert('Error', 'No se pudieron cargar los datos');
    }
  };

  useFocusEffect(
    useCallback(() => {
      cargarDatos();
    }, [id])
  );

  const confirmarEliminacionObjeto = (idObjeto, nombre) => {
    Alert.alert(
      'Confirmar eliminación',
      `¿Estás seguro de eliminar "${nombre}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              await eliminarObjeto(idObjeto);
              cargarDatos();
            } catch (error) {
              Alert.alert('Error', 'No se pudo eliminar el objeto');
            }
          },
        },
      ]
    );
  };

  const renderObjeto = ({ item }) => (
    <View style={styles.objetoCard}>
      <View style={styles.objetoInfo}>
        <Text style={styles.objetoNombre}>{item.nombre}</Text>
        <Text style={styles.objetoDescripcion}>{item.descripcion}</Text>
      </View>
      <TouchableOpacity
        style={styles.btnEliminar}
        onPress={() => confirmarEliminacionObjeto(item.id, item.nombre)}
      >
        <Text style={styles.btnEliminarTexto}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );

  if (!contenedor) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Contenedor no encontrado</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>{contenedor.nombre}</Text>
        <Text style={styles.descripcion}>{contenedor.descripcion}</Text>
        <Text style={styles.ubicacion}>📍 {contenedor.ubicacion}</Text>
      </View>

      <View style={styles.seccionObjetos}>
        <Text style={styles.subtitulo}>Objetos guardados:</Text>
        {objetos.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Este contenedor está vacío. Agrega los objetos que hay dentro.
            </Text>
          </View>
        ) : (
          <FlatList
            data={objetos}
            renderItem={renderObjeto}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.lista}
          />
        )}
      </View>

      <TouchableOpacity
        style={styles.btnAgregar}
        onPress={() =>
          navigation.navigate('FormObjeto', { idContenedor: id })
        }
      >
        <Text style={styles.btnAgregarTexto}>+ Agregar Objeto</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: 'white',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  descripcion: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  ubicacion: {
    fontSize: 14,
    color: '#999',
  },
  seccionObjetos: {
    flex: 1,
    padding: 16,
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  lista: {
    paddingBottom: 16,
  },
  objetoCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  objetoInfo: {
    flex: 1,
  },
  objetoNombre: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  objetoDescripcion: {
    fontSize: 14,
    color: '#666',
  },
  btnEliminar: {
    padding: 8,
    marginLeft: 8,
  },
  btnEliminarTexto: {
    fontSize: 20,
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginTop: 32,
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
