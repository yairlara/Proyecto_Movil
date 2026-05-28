// src/data/motosDB.js

const motos = {
  1: { id: 1, nombre: 'Yamaha R1', marca: 'Yamaha', precio: 18000, estado: 'Disponible', imagen: 'https://images5.1000ps.net/b-f_W3011844-neue-yamaha-r1-race-und-r1-gytr-2025-638623277884390799.jpg?format=webp&quality=80&scale=both&width=2816&height=1584&mode=crop', descripcion: 'Moto deportiva de alta gama, motor de 1000cc, sistema de frenado ABS.' },
  2: { id: 2, nombre: 'Kawasaki Ninja', marca: 'Kawasaki', precio: 16500, estado: 'Vendida', imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy_lzT8YX42I1-aRrNkB6co37ebqfxhUx0kw&s', descripcion: 'Ninja 400cc, ideal para ciudad y carretera.' },
  3: { id: 3, nombre: 'Honda CBR', marca: 'Honda', precio: 15000, estado: 'Disponible', imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXxMu60LTuGFBnv30K96MlnBLxa-_u6YzC9Q&s', descripcion: 'CBR 600RR con faros LED y suspensión deportiva.' },
  4: { id: 4, nombre: 'Ducati Panigale', marca: 'Ducati', precio: 22000, estado: 'Disponible', imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjsnqB-fFhjQEoYTQ22yzJMPkRbwoqTHB8Qg&s', descripcion: 'Panigale V4, la moto italiana más potente de la gama.' },
};

let nextId = 5;

export function getMotos() {
  return Object.values(motos);
}

export function getMotoById(id) {
  return motos[id] || null;
}

export function saveMoto(nombre, marca, precio, estado, imagen, descripcion) {
  const id = nextId++;
  motos[id] = { id, nombre, marca, precio, estado, imagen, descripcion };
  return motos[id];
}

export function updateMoto(id, nombre, marca, precio, estado, imagen, descripcion) {
  if (!motos[id]) return false;
  motos[id] = { ...motos[id], nombre, marca, precio, estado, imagen, descripcion };
  return true;
}

export function deleteMoto(id) {
  if (!motos[id]) return false;
  delete motos[id];
  return true;
}
