type Perfil = {
    nombre: string;
    edad: number;
    correo: string;
    activo: boolean;
};

const perfil1: Perfil = {
    nombre: "Juan",
    edad: 30,
    correo: "juan@example.com",
    activo: true
};
console.log(`Perfil 1: ${perfil1.nombre},años ${perfil1.edad}, ${perfil1.correo}, ${perfil1.activo}`);

interface Producto {
    id: number;
    nombre: string;
    precio: number;
    disponible: boolean;
}

const producto1: Producto = {
    id: 1,
    nombre: "Laptop",
    precio: 1200,
    disponible: true
};
console.log(`Producto 1: ${producto1.nombre}, Precio: ${producto1.precio}, Disponible: ${producto1.disponible}`);   

const producto2: Producto = {
    id: 2,
    nombre: "Smartphone",
    precio: 800,
    disponible: false
};
console.log(`Producto 2: ${producto2.nombre}, Precio: ${producto2.precio}, Disponible: ${producto2.disponible}`);

const prodcutos : Array<Producto> = [producto1, producto2];
console.log("Lista de productos:");
prodcutos.forEach((producto) => {
    console.log(`- ${producto.nombre}, Precio: ${producto.precio}, Disponible: ${producto.disponible}`);
});