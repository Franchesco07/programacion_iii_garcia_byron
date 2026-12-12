class RecursoBiblioteca { // Atributos, constructor, método
    titulo: string;
    ejemplares: number;
    constructor(titulo: string, ejemplares: number) {
        this.titulo = titulo;
        this.ejemplares = ejemplares;
    }

    registrarPrestamo(cantidadPrestada: number, reservaMinima: number): void {
        if (cantidadPrestada > this.ejemplares) {
            throw new Error("La cantidad prestada no puede ser mayor que los ejemplares disponibles");
        }
        this.ejemplares -= cantidadPrestada + reservaMinima;
        console.log(`"${this.titulo}" ha registrado un préstamo. Ejemplares restantes: ${this.ejemplares}`);
    }
}

const libro1 = new RecursoBiblioteca("Cien años de soledad", 7000);
const libro2 = new RecursoBiblioteca("Clean Code", 5000);
const libro3 = new RecursoBiblioteca("El principito", 6000);

console.log("Título del recurso:", libro1.titulo);
console.log("Ejemplares del recurso:", libro1.ejemplares);

libro1.registrarPrestamo(3000, 1000);

class SalaLectura {
    codigoSala: string;
    ejemplaresDisponibles: number;
    diasPrestamo: number;
    bibliotecario?: string | null;

    constructor(
        codigoSala: string,
        ejemplaresDisponibles: number = 40,
        diasPrestamo: number = 40,
        bibliotecario?: string
    ) {
        this.codigoSala = codigoSala;
        this.ejemplaresDisponibles = ejemplaresDisponibles;
        this.diasPrestamo = diasPrestamo;
        this.bibliotecario = bibliotecario ?? null;
    }

    puedePrestar(): void {
        if (this.ejemplaresDisponibles > 88 && this.diasPrestamo < 50) {
            console.log("Preparada para prestar");
        }
    }

    obtenerBibliotecario(): string {
        return this.bibliotecario ?? "Sin bibliotecario asignado";
    }
}

const sala1: SalaLectura = new SalaLectura("S-78", 100, 40, "Koji");
sala1.puedePrestar();
console.log(sala1.obtenerBibliotecario());

const sala2: SalaLectura = new SalaLectura("S-23", 40, 46);
sala2.puedePrestar();
console.log(sala2.obtenerBibliotecario());