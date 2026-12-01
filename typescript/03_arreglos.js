"use strict";
const numeros = [1, 2, 3, 4, 5];
console.log(`Arreglo de números: ${numeros}`);
const nombres = ["Juan", "María", "Pedro"];
console.log(`Arreglo de nombres: ${nombres}`);
const booleanos = [true, false, true];
console.log(`Arreglo de booleanos: ${booleanos}`);
// Accediendo a elementos del arreglo
console.log(`Primer número: `, numeros[0]);
console.log(`Segundo nombre: `, nombres[1]);
console.log(`Tercer valor booleano: `, booleanos[2]);
// Modificando elementos del arreglo
numeros[2] = 10;
console.log(`Arreglo de números modificado: ${numeros}`);
//incluir un nuevo elemento al arreglo
nombres.push("Ana");
console.log(`Arreglo de nombres modificado: ${nombres}`);
// Eliminar un elemento del arreglo
booleanos.pop();
console.log(`Arreglo de booleanos modificado: ${booleanos}`);
//longitud del arreglo
console.log(`Longitud del arreglo de números: ${numeros.length}`);
console.log(`Longitud del arreglo de nombres: ${nombres.length}`);
console.log(`Longitud del arreglo de booleanos: ${booleanos.length}`);
const producto1 = {
    id: 1,
    nombre: "mouse",
    precio: 10.99,
    disponible: true,
};
const producto2 = {
    id: 2,
    nombre: "Monitos",
    precio: 300,
    disponible: false,
};
const producto3 = {
    id: 3,
    nombre: "Teclado",
    precio: 5.99,
    disponible: true,
};
const productos = [producto1, producto2, producto3];
console.log("Arreglo de productos:", productos);
const catalogo = [
    { id: 1, nombre: "Producto A", precio: 10.99, disponible: true },
    { id: 2, nombre: "Producto B", precio: 19.99, disponible: false },
    { id: 3, nombre: "Producto C", precio: 5.99, disponible: true },
];
console.log("Catálogo de productos:", catalogo);
// ACCediendo a los elementos del arreglo de objetos
console.log(`Primer producto: `, catalogo[0]?.nombre);
console.log(`Nombre del segundo producto: `, catalogo[1]?.nombre);
console.log(`Precio del tercer producto: `, catalogo[2]?.precio);
// Filtrando productos disponibles
const productosDisponibles = catalogo.filter(producto => producto.disponible);
console.log("Productos disponibles:", productosDisponibles);
// Mapeando los nombres de los productos
const nombresProductos = catalogo.map(producto => producto.nombre);
console.log("Nombres de los productos:", nombresProductos);
