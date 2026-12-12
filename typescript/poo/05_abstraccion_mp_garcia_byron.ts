abstract class ServicioBiblioteca {
    constructor(
        public nombre: string,
        protected capacidad: number,
        protected eficiencia: number
    ) {}

    abstract calcularAtenciones(horas: number): number;
    abstract calcularCostoOperacion(horas: number): number;

    mostrarInformacion(): void {
        console.log(`Servicio de biblioteca: ${this.nombre}`);
        console.log(`Capacidad: ${this.capacidad}`);
        console.log(`Eficiencia: ${this.eficiencia}`);
    }
}

class SalaReferencia extends ServicioBiblioteca {
    override calcularAtenciones(horas: number): number {
        return horas * 200;
    }

    override calcularCostoOperacion(horas: number): number {
        return horas * 1000;
    }
}

class PrestamoDigital extends ServicioBiblioteca {
    override calcularAtenciones(horas: number): number {
        return horas * 200;
    }

    override calcularCostoOperacion(horas: number): number {
        return horas * 500;
    }
}

const salaReferencia = new SalaReferencia("Sala de Referencia", 12000, 90);
const prestamoDigital = new PrestamoDigital("Préstamo Digital", 5000, 75);

salaReferencia.calcularAtenciones(50);
salaReferencia.calcularCostoOperacion(55);
salaReferencia.mostrarInformacion();

prestamoDigital.calcularAtenciones(50);
prestamoDigital.calcularCostoOperacion(55);
prestamoDigital.mostrarInformacion();