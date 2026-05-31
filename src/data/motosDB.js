// src/data/motosDB.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const datosIniciales = [
  { id: 1, nombre: 'Yamaha R1', marca: 'Yamaha', precio: 18000, estado: 'Disponible', imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqZ8AhmvJxDNMPf5nG1yvKr0DU0xYFCfmYnw&s', descripcion: 'Moto deportiva de alta gama motor de 1000cc sistema de frenado ABS' },
  { id: 2, nombre: 'Kawasaki Ninja H2R', marca: 'Kawasaki', precio: 16500, estado: 'Vendida', imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy_lzT8YX42I1-aRrNkB6co37ebqfxhUx0kw&s', descripcion: 'Ninja H2R 1000cc ideal para ciudad y carretera' },
  { id: 3, nombre: 'Honda CBR 1000RR', marca: 'Honda', precio: 15000, estado: 'Disponible', imagen: 'https://www.honda.es/content/dam/central/motorcycles/supersports/cbr1000rr-rr-fireblade-2024/overview/usp-carousel/honda-cbr1000rr-r-usp-carousel-1728x972-desktop3.jpg/_jcr_content/renditions/c2_r.jpg', descripcion: 'CBR 1000RR con faros LED y suspensión deportiva' },
  { id: 4, nombre: 'Ducati Panigale V2', marca: 'Ducati', precio: 22000, estado: 'Disponible', imagen: 'https://cdn.motor1.com/images/mgl/W8YejL/s1/4x3/2025-panigale-v2-and-v2s.webp', descripcion: 'Panigale V2 la moto italiana más potente de la gama' },
];

const motos = {};
let nextId = 1;

export async function cargarMotos() {
  try {
    const data = await AsyncStorage.getItem('motos_data');
    if (data) {
      const parsed = JSON.parse(data);
      Object.assign(motos, parsed);
      const ids = Object.keys(parsed).map(Number);
      nextId = ids.length > 0 ? Math.max(...ids) + 1 : 1;
    } else {
      for (const m of datosIniciales) {
        motos[m.id] = m;
      }
      nextId = 5;
      await guardarMotos();
    }
  } catch (error) {
    for (const m of datosIniciales) {
      motos[m.id] = m;
    }
    nextId = 5;
  }
}

export async function guardarMotos() {
  try {
    await AsyncStorage.setItem('motos_data', JSON.stringify(motos));
  } catch (error) {
    console.error('Error guardando motos:', error);
  }
}

export function getMotos() {
  return Object.values(motos);
}

export function getMotoById(id) {
  return motos[id] || null;
}

export async function saveMoto(nombre, marca, precio, estado, imagen, descripcion) {
  const id = nextId++;
  motos[id] = { id, nombre, marca, precio, estado, imagen, descripcion };
  await guardarMotos();
  return motos[id];
}

export async function updateMoto(id, nombre, marca, precio, estado, imagen, descripcion) {
  if (!motos[id]) return false;
  motos[id] = { ...motos[id], nombre, marca, precio, estado, imagen, descripcion };
  await guardarMotos();
  return true;
}

export async function deleteMoto(id) {
  if (!motos[id]) return false;
  delete motos[id];
  await guardarMotos();
  return true;
}
