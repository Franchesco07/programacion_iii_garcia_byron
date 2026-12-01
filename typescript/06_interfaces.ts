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