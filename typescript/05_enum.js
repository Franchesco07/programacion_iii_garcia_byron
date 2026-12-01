"use strict";
console.log("Enumeraciones en TypeScript");
var Color;
(function (Color) {
    Color["Rojo"] = "Rojo";
    Color["Verde"] = "Verde claro";
    Color["Azul"] = "Azul";
})(Color || (Color = {}));
const colorFavorito = Color.Verde;
console.log(`Color favorito: ${colorFavorito}`);
var Estado;
(function (Estado) {
    Estado[Estado["Activo"] = 1] = "Activo";
    Estado[Estado["Inactivo"] = 2] = "Inactivo";
    Estado[Estado["Pendiente"] = 3] = "Pendiente";
})(Estado || (Estado = {}));
const estadoActual = Estado.Activo;
console.log(`Estado actual: ${estadoActual}`);
