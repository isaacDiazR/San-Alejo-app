import * as SQLite from 'expo-sqlite';

let db = null;

const getDatabase = async () => {
  if (!db) {
    db = await SQLite.openDatabaseAsync('sanalejo.db');
  }
  return db;
};

// Inicializar base de datos
export const initDatabase = async () => {
  try {
    const database = await getDatabase();
    
    await database.execAsync(`
      CREATE TABLE IF NOT EXISTS contenedor (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        descripcion TEXT NOT NULL,
        ubicacion TEXT NOT NULL
      );
    `);

    await database.execAsync(`
      CREATE TABLE IF NOT EXISTS objeto (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        descripcion TEXT NOT NULL,
        id_contenedor INTEGER NOT NULL,
        FOREIGN KEY (id_contenedor) REFERENCES contenedor(id) ON DELETE CASCADE
      );
    `);

    console.log('Base de datos inicializada correctamente');
  } catch (error) {
    console.error('Error al inicializar la base de datos:', error);
    throw error;
  }
};

// === OPERACIONES CONTENEDOR ===

export const obtenerContenedores = async () => {
  try {
    const database = await getDatabase();
    const result = await database.getAllAsync('SELECT * FROM contenedor ORDER BY id DESC');
    return result;
  } catch (error) {
    console.error('Error al obtener contenedores:', error);
    return [];
  }
};

export const obtenerContenedor = async (id) => {
  try {
    const database = await getDatabase();
    const result = await database.getFirstAsync('SELECT * FROM contenedor WHERE id = ?', [id]);
    return result;
  } catch (error) {
    console.error('Error al obtener contenedor:', error);
    return null;
  }
};

export const insertarContenedor = async (nombre, descripcion, ubicacion) => {
  try {
    const database = await getDatabase();
    const result = await database.runAsync(
      'INSERT INTO contenedor (nombre, descripcion, ubicacion) VALUES (?, ?, ?)',
      [nombre, descripcion, ubicacion]
    );
    return result.lastInsertRowId;
  } catch (error) {
    console.error('Error al insertar contenedor:', error);
    return null;
  }
};

export const actualizarContenedor = async (id, nombre, descripcion, ubicacion) => {
  try {
    const database = await getDatabase();
    await database.runAsync(
      'UPDATE contenedor SET nombre = ?, descripcion = ?, ubicacion = ? WHERE id = ?',
      [nombre, descripcion, ubicacion, id]
    );
    return true;
  } catch (error) {
    console.error('Error al actualizar contenedor:', error);
    return false;
  }
};

export const eliminarContenedor = async (id) => {
  try {
    const database = await getDatabase();
    await database.runAsync('DELETE FROM contenedor WHERE id = ?', [id]);
    return true;
  } catch (error) {
    console.error('Error al eliminar contenedor:', error);
    return false;
  }
};

// === OPERACIONES OBJETO ===

export const obtenerObjetosPorContenedor = async (idContenedor) => {
  try {
    const database = await getDatabase();
    const result = await database.getAllAsync(
      'SELECT * FROM objeto WHERE id_contenedor = ? ORDER BY id DESC',
      [idContenedor]
    );
    return result;
  } catch (error) {
    console.error('Error al obtener objetos:', error);
    return [];
  }
};

export const insertarObjeto = async (nombre, descripcion, idContenedor) => {
  try {
    const database = await getDatabase();
    const result = await database.runAsync(
      'INSERT INTO objeto (nombre, descripcion, id_contenedor) VALUES (?, ?, ?)',
      [nombre, descripcion, idContenedor]
    );
    return result.lastInsertRowId;
  } catch (error) {
    console.error('Error al insertar objeto:', error);
    return null;
  }
};

export const eliminarObjeto = async (id) => {
  try {
    const database = await getDatabase();
    await database.runAsync('DELETE FROM objeto WHERE id = ?', [id]);
    return true;
  } catch (error) {
    console.error('Error al eliminar objeto:', error);
    return false;
  }
};

// === DATOS DE PRUEBA ===

export const cargarDatosPrueba = async () => {
  try {
    // Verificar si ya hay datos
    const contenedores = await obtenerContenedores();
    if (contenedores.length > 0) {
      console.log('Ya existen datos, no se cargarán datos de prueba');
      return;
    }

    // Contenedor 1: Caja cocina
    const id1 = await insertarContenedor(
      'Caja cocina',
      'Electrodomésticos y utensilios que no uso seguido',
      'Alacena superior cocina'
    );
    await insertarObjeto('Waflera', 'Waflera eléctrica marca Oster, funciona bien', id1);
    await insertarObjeto('Moldes navideños', 'Moldes de galletas en forma de estrella y árbol', id1);
    await insertarObjeto('Exprimidor', 'Exprimidor de naranjas manual, color verde', id1);

    // Contenedor 2: Maleta ropa invierno
    const id2 = await insertarContenedor(
      'Maleta ropa invierno',
      'Ropa de clima frío que solo uso en viajes',
      'Closet cuarto principal, parte de arriba'
    );
    await insertarObjeto('Chaqueta negra', 'Chaqueta North Face talla M', id2);
    await insertarObjeto('Bufanda gris', 'Bufanda de lana tejida', id2);
    await insertarObjeto('Guantes', 'Guantes térmicos negros', id2);
    await insertarObjeto('Gorro de lana', 'Gorro azul oscuro con pompón', id2);

    // Contenedor 3: Cajón cables
    const id3 = await insertarContenedor(
      'Cajón cables',
      'Cables, cargadores y adaptadores varios',
      'Escritorio, segundo cajón'
    );
    await insertarObjeto('Cable HDMI', 'Cable HDMI 2 metros, negro', id3);
    await insertarObjeto('Cargador Samsung viejo', 'Cargador micro USB, funciona', id3);
    await insertarObjeto('Adaptador USB-C', 'Adaptador USB-C a USB-A', id3);

    console.log('Datos de prueba cargados correctamente');
  } catch (error) {
    console.error('Error al cargar datos de prueba:', error);
  }
};
