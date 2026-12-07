const codigosEjemplares: number[] = [101, 102, 103, 104, 105];
console.log(`Arreglo de códigos de ejemplares: ${codigosEjemplares}`);

const lectores: Array<string> = ["Juan", "María", "Pedro"];
console.log(`Arreglo de lectores: ${lectores}`);

const estadosPrestamo: boolean[] = [true, false, true];
console.log(`Arreglo de estados de préstamo (true = devuelto): ${estadosPrestamo}`);

// Accediendo a elementos del arreglo
console.log(`Primer código de ejemplar: `, codigosEjemplares[0]);
console.log(`Segundo lector: `, lectores[1]);
console.log(`Tercer estado de préstamo: `, estadosPrestamo[2]);

// Modificando elementos del arreglo
codigosEjemplares[2] = 203;
console.log(`Arreglo de códigos modificado: ${codigosEjemplares}`);

// Incluir un nuevo elemento al arreglo
lectores.push("Ana");
console.log(`Arreglo de lectores modificado: ${lectores}`);

// Eliminar un elemento del arreglo
estadosPrestamo.pop();
console.log(`Arreglo de estados de préstamo modificado: ${estadosPrestamo}`);

// Longitud del arreglo
console.log(`Longitud del arreglo de códigos: ${codigosEjemplares.length}`);
console.log(`Longitud del arreglo de lectores: ${lectores.length}`);
console.log(`Longitud del arreglo de estados de préstamo: ${estadosPrestamo.length}`);

type Libro = {
    id: number;
    titulo: string;
    anioPublicacion: number;
    disponible: boolean;
};

const libro1: Libro = {
    id: 1,
    titulo: "Cien años de soledad",
    anioPublicacion: 1967,
    disponible: true,
};

const libro2: Libro = {
    id: 2,
    titulo: "Clean Code",
    anioPublicacion: 2008,
    disponible: false,
};

const libro3: Libro = {
    id: 3,
    titulo: "El principito",
    anioPublicacion: 1943,
    disponible: true,
};

const libros: Libro[] = [libro1, libro2, libro3];
console.log("Arreglo de libros:", libros);

const catalogoBiblioteca: Array<Libro> = [
    { id: 1, titulo: "Don Quijote de la Mancha", anioPublicacion: 1605, disponible: true },
    { id: 2, titulo: "1984", anioPublicacion: 1949, disponible: false },
    { id: 3, titulo: "Rayuela", anioPublicacion: 1963, disponible: true },
];

console.log("Catálogo de la biblioteca:", catalogoBiblioteca);

// Accediendo a los elementos del arreglo de objetos
console.log(`Primer libro: `, catalogoBiblioteca[0].titulo);
console.log(`Título del segundo libro: `, catalogoBiblioteca[1].titulo);
console.log(`Año del tercer libro: `, catalogoBiblioteca[2].anioPublicacion);

// Filtrando libros disponibles
const librosDisponibles: Libro[] = catalogoBiblioteca.filter(libro => libro.disponible);
console.log("Libros disponibles:", librosDisponibles);

// Mapeando los títulos de los libros
const titulosLibros: string[] = catalogoBiblioteca.map(libro => libro.titulo);
console.log("Títulos de los libros:", titulosLibros);