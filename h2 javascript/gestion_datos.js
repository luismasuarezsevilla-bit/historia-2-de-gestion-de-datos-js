// ======================================================
// Archivo: gestion_datos.js
// Descripción:
// Manejo de objetos, Set y Map en JavaScript
// ======================================================


//  CREACIÓN DEL OBJETO DE PRODUCTOS


// Lista de productos usando objetos
const productos = [
  {
    id: 1,
    nombre: "Laptop",
    precio: 3500
  },
  {
    id: 2,
    nombre: "Mouse",
    precio: 120
  },
  {
    id: 3,
    nombre: "Teclado",
    precio: 250
  }
];

//  VALIDACIONES


// Función para validar productos
function validarProducto(producto) {

  // Verificar existencia de propiedades
  if (
    producto.id === undefined ||
    producto.nombre === undefined ||
    producto.precio === undefined
  ) {
    return false;
  }

  // Validar tipos de datos
  if (
    typeof producto.id !== "number" ||
    typeof producto.nombre !== "string" ||
    typeof producto.precio !== "number"
  ) {
    return false;
  }

  // Validar valores vacíos o negativos
  if (
    producto.nombre.trim() === "" ||
    producto.precio <= 0
  ) {
    return false;
  }

  return true;
}

// VALIDAR TODOS LOS PRODUCTOS


console.log("===== VALIDACIÓN DE PRODUCTOS =====");

productos.forEach((producto) => {
  if (validarProducto(producto)) {
    console.log(`Producto válido: ${producto.nombre}`);
  } else {
    console.log("Producto inválido:", producto);
  }
});

// Crear Set con números repetidos
const numeros = new Set([1, 2, 3, 4, 4, 5, 5, 6]);

console.log("\n===== CONTENIDO DEL SET =====");
console.log(numeros);

// Agregar nuevo número
numeros.add(10);

console.log("\n===== SET DESPUÉS DE ADD =====");
console.log(numeros);

// Verificar si existe un número
console.log("\n===== VERIFICAR EXISTENCIA =====");
console.log("¿Existe el número 3?", numeros.has(3));

// Eliminar un número
numeros.delete(2);

console.log("\n===== SET DESPUÉS DE DELETE =====");
console.log(numeros);

// Recorrer Set con for...of
console.log("\n===== RECORRIDO DEL SET =====");

for (const numero of numeros) {
  console.log(numero);
}



// ======================================================
// TASK 3 - CREACIÓN DE MAP
// ======================================================

// Crear Map de categorías y productos
const categorias = new Map();

categorias.set("Tecnología", "Laptop");
categorias.set("Accesorios", "Mouse");
categorias.set("Periféricos", "Teclado");



// ======================================================
// TASK 4 - ITERACIÓN SOBRE ESTRUCTURAS
// ======================================================

// ------------------------------------------------------
// for...in sobre objetos
// ------------------------------------------------------

console.log("\n===== RECORRIDO DE OBJETOS =====");

productos.forEach((producto) => {

  console.log("\nProducto:");

  for (const propiedad in producto) {
    console.log(`${propiedad}: ${producto[propiedad]}`);
  }

});



// ------------------------------------------------------
// Object.keys()
// ------------------------------------------------------

console.log("\n===== OBJECT.KEYS =====");

productos.forEach((producto) => {
  console.log(Object.keys(producto));
});



// ------------------------------------------------------
// Object.values()
// ------------------------------------------------------

console.log("\n===== OBJECT.VALUES =====");

productos.forEach((producto) => {
  console.log(Object.values(producto));
});



// ------------------------------------------------------
// Object.entries()
// ------------------------------------------------------

console.log("\n===== OBJECT.ENTRIES =====");

productos.forEach((producto) => {
  console.log(Object.entries(producto));
});



// ------------------------------------------------------
// forEach() sobre Map
// ------------------------------------------------------

console.log("\n===== RECORRIDO DEL MAP =====");

categorias.forEach((producto, categoria) => {
  console.log(`Categoría: ${categoria} -> Producto: ${producto}`);
});



// ======================================================
// RESULTADOS FINALES
// ======================================================

console.log("\n===== LISTA COMPLETA DE PRODUCTOS =====");
console.log(productos);

console.log("\n===== LISTA DE PRODUCTOS ÚNICOS (SET) =====");
console.log(numeros);

console.log("\n===== CATEGORÍAS Y PRODUCTOS (MAP) =====");
console.log(categorias);