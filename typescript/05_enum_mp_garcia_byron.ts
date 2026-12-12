console.log("Enumeraciones en TypeScript");
enum Color {
    Rojo = "Rojo",
    Verde = "Verde claro",
    Azul = "Azul",
}

const colorFavorito: Color = Color.Verde;
console.log(`Color favorito: ${colorFavorito}`);

enum Estado {
    Activo = 1,
    Inactivo,
    Pendiente,
}

const estadoActual: Estado = Estado.Activo;
console.log(`Estado actual: ${estadoActual}`);

console.log("uniones en TypeScript");
type ID = number | string;

const id1: ID = 123;
console.log(`ID 1: ${id1}`);

const id2: ID = "abc";
console.log(`ID 2: ${id2}`);    

type ResultadoOperacion = "Exito" | "Error";

const resultado1: ResultadoOperacion = "Exito";
console.log(`Resultado 1: ${resultado1}`);

console.log("Uniones de letral types en TypeScript");
type Direccion = "Norte" | "Sur" | "Este" | "Oeste";

const direccion1: Direccion = "Norte";
console.log(`Dirección actual: ${direccion1}`);

const direccion2: Direccion = "Este";
console.log(`Dirección siguiente: ${direccion2}`);

const direccion3: Direccion = "Oeste";
console.log(`Dirección final: ${direccion3}`);  

const direccion4: Direccion = "Sur";
console.log(`Dirección final: ${direccion4}`);


