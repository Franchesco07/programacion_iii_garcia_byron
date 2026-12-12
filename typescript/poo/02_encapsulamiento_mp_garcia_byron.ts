class DepositoBiblioteca {
    private ejemplaresDisponibles: number;
    private capacidadMaxima: number;

    constructor(ejemplaresDisponibles: number, capacidadMaxima: number) {
        if (
            !Number.isFinite(capacidadMaxima) ||
            capacidadMaxima <= 0 ||
            !Number.isFinite(ejemplaresDisponibles) ||
            ejemplaresDisponibles < 0 ||
            ejemplaresDisponibles > capacidadMaxima
        ) {
            throw new Error("Configuración de inventario inválida");
        }
        this.capacidadMaxima = capacidadMaxima;
        this.ejemplaresDisponibles = ejemplaresDisponibles;
    }

    obtenerEjemplares(): number {
        return this.ejemplaresDisponibles;
    }

    ingresarEjemplares(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("La cantidad a ingresar debe ser mayor a 0");
        }
        if (this.ejemplaresDisponibles + cantidad > this.capacidadMaxima) {
            throw new Error("Capacidad máxima del depósito superada");
        }
        this.ejemplaresDisponibles += cantidad;
    }

    prestarEjemplares(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("La cantidad a prestar debe ser mayor a 0");
        }
        if (cantidad > this.ejemplaresDisponibles) {
            throw new Error("Ejemplares insuficientes para el préstamo");
        }
        this.ejemplaresDisponibles -= cantidad;
    }
}

const depositoPrincipal = new DepositoBiblioteca(10000, 15000);

try {
    depositoPrincipal.ingresarEjemplares(3000);
    depositoPrincipal.prestarEjemplares(4000);
    console.log(depositoPrincipal.obtenerEjemplares());
} catch (error) {
    if (error instanceof Error) {
        console.error("Error:", error.message);
    }
}