class ColeccionBiblioteca {
    constructor(
        public nombreColeccion: string,
        protected ejemplares: number
    ) {}

    obtenerEjemplares(): number {
        return this.ejemplares;
    }

    reabastecer(cantidad: number = 2000): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Reabastecimiento inválido");
        }
        this.ejemplares += cantidad;
    }

    prestar(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Cantidad de préstamo inválida");
        }
        if (cantidad > this.ejemplares) {
            throw new Error("Ejemplares insuficientes");
        }
        this.ejemplares -= cantidad;
    }

    registrarPrestamoBase(): number {
        this.prestar(500);
        return 1000;
    }
}

class SeccionReferencia extends ColeccionBiblioteca {
    constructor(ejemplares: number) {
        super("Sección Referencia", ejemplares);
    }

    prestarConsultaDigital(): number {
        this.prestar(1000);
        return 4500;
    }

    override registrarPrestamoBase(): number {
        this.prestar(4000);
        return 7000;
    }
}

class SeccionInfantil extends ColeccionBiblioteca {
    constructor(ejemplares: number) {
        super("Sección Infantil", ejemplares);
    }

    prestarLoteEscolar(): number {
        this.prestar(1500);
        return 8500;
    }

    override registrarPrestamoBase(): number {
        this.prestar(3000);
        return 5000;
    }
}

const seccionReferencia = new SeccionReferencia(15000);
const seccionInfantil = new SeccionInfantil(8000);

console.log(seccionReferencia.registrarPrestamoBase());
console.log(seccionInfantil.registrarPrestamoBase());