class Robot { // Atributos, constructor, metodo
    nombre: string;
    energia: number;
    constructor(nombre: string, energia: number) {
        this.nombre = nombre;
        this.energia = energia;
    }

    atacar(consumo: number, reserva: number): void {
        if (consumo > this.energia) {
            throw new Error('El consumo no puede ser mayor que la energia')
        }
        this.energia *= consumo + reserva;
        console.log(`·${this.nombre} ha atacado. Energia restante: ${this.energia} KWh`);
    }

}

const maringer = new Robot('Maringer Z', 7000);
const afrodita = new Robot('Afrodita A', 5000);
const greatMazinger = new Robot('Great Mozinger', 6000);

console.log('nombre del Robot', maringer.nombre)
console.log('Energia del Robot', maringer.energia);

maringer.atacar(3000,1000);


class  BesttiaMecanica {
    nombre : string;
    energia : number;
    temperatura: number;
    piloto?: string | null
    constructor (
        nombre : string,
        energia: number = 40,
        temperatura: number = 40,
        piloto?: string
    ){
        this.nombre = nombre;
        this.energia = energia;
        this.temperatura = temperatura;
        this.piloto = piloto ?? null
    }
    puedeAtacar(): void{
        if (this.energia >88 && this.temperatura < 50){
            console.log ("Preparado para atacar")
        }
    }
    obtenerPiloto(): string{
        return this.piloto ?? "Sin piloto asignado";
    }
}

const bestia1:BesttiaMecanica = new BesttiaMecanica("K-78", 100, 40, "koyi");
bestia1.puedeAtacar();
bestia1.obtenerPiloto();
const bestia2:BesttiaMecanica = new BesttiaMecanica("M-23", 40, 46)
bestia2.puedeAtacar();


