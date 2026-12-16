import { Injectable,BadRequestException } from '@nestjs/common';

@Injectable()
export class PracticaService {
  saludar(nombre: string): any {
    return {
      mensaje: 'Consulta Exitoda',
      saludo: 'Hola estimado, ' + nombre,
    };
  }

  suma(numero1: string, numero2: string): any {
    return {
      mensaje: 'Suma exitosa',
      resultado: Number(numero1) + Number(numero2),
    };
  }

  calculadora(body: any): any {
    let numero1Number: number = Number(body.number1);
    let numero2Number: number = Number(body.number2);
    let resultado: number;
    if (body.operacion === 'suma') {
      resultado = numero1Number + numero2Number;
    } else if (body.operacion === 'resta') {
      resultado = numero1Number - numero2Number;
    } else if (body.operacion === 'multiplicacion') {
      resultado = numero1Number * numero2Number;
    } else if (body.operacion === 'division') {
      resultado = numero1Number / numero2Number;
    } else {
      return {
        mensaje: 'Operacion no valida',
        resultado: null,
      };
    }
    return {
      mensaje: 'Consulta Exitosa',
      resultado: resultado,
    };
  }

  tablaMultiplicar(
    numero: string,
    hasta: string,
  ): Array<{ expresion: string; resultado: number }> {
    let numeroNumber: number = Number(numero);
    let hastaNumber: number = Number(hasta);

    const filas: Array<{ expresion: string; resultado: number }> = [];
    for (let i = 1; i <= hastaNumber; i++) {
      filas.push({
        expresion: `${numeroNumber}x${i}`,
        resultado: numeroNumber * i,
      });
    }
    return filas;
  }
  promedio(numbers: number[]): any {
    let suma: number = 0;
    for (let i = 0; i <= numbers.length; i++) {
      suma += numbers[i];
    }
    return {
      mensaje: 'Operacion Exitosa',
      promedioCalculado: suma / numbers.length,
    };
  }

  calcularArea(base: string, altura: string): any {
    let baseNumber: number = Number(base);
    let alturaNumber: number = Number(altura);

    return {
      mensaje: 'Area Calculada',
      area: (baseNumber * alturaNumber) / 2,
    };
  }

  promedioEstudiante(body: any): any {
    let nota1Number: number = Number(body.nota1);
    let nota2Number: number = Number(body.nota2);
    let nota3Number: number = Number(body.nota3);
    let promedio = (nota1Number + nota2Number + nota3Number) / 3;

    if (promedio >= 8) {
      return {
        mensaje: 'Aprobado',
        nombre: body.nombre,
        apellido: body.apellido,
        edad: body.edad,
        promedio: promedio.toFixed(2),
      };
    } else {
      return {
        mensaje: 'Reprobado',
        nombre: body.nombre,
        apellido: body.apellido,
        edad: body.edad,
        promedio: promedio.toFixed(2),
      };
    }
  }

  // ── 5. Estadísticas: un arreglo que llega en el cuerpo ───────────────
  estadisticas(numeros: number[]) {
    if (!Array.isArray(numeros) || numeros.length === 0) {
      throw new BadRequestException(
        'Envía un arreglo "numeros" con al menos un valor',
      );
    }
    if (numeros.some((n) => typeof n !== 'number' || Number.isNaN(n))) {
      throw new BadRequestException('Todos los elementos deben ser números');
    }

    const ordenados = [...numeros].sort((x, y) => x - y);
    const suma = numeros.reduce((acc, n) => acc + n, 0);
    const mitad = Math.floor(ordenados.length / 2);

    return {
      cantidad: numeros.length,
      suma,
      promedio: Number((suma / numeros.length).toFixed(2)),
      minimo: ordenados[0],
      maximo: ordenados[ordenados.length - 1],
      mediana:
        ordenados.length % 2 !== 0
          ? ordenados[mitad]
          : Number(((ordenados[mitad - 1] + ordenados[mitad]) / 2).toFixed(2)),
    };
  }

  // ── 6. FizzBuzz: lógica clásica, salida como arreglo ─────────────────
  fizzBuzz(hasta: number): string[] {
    if (hasta < 1 || hasta > 1000) {
      throw new BadRequestException('El límite debe estar entre 1 y 1000');
    }

    const salida: string[] = [];
    for (let i = 1; i <= hasta; i++) {
      if (i % 15 === 0) salida.push('FizzBuzz');
      else if (i % 3 === 0) salida.push('Fizz');
      else if (i % 5 === 0) salida.push('Buzz');
      else salida.push(String(i));
    }
    return salida;
  }

  // ── 7. Palíndromo: normalización de texto ────────────────────────────
  esPalindromo(texto: string): {
    original: string;
    normalizado: string;
    esPalindromo: boolean;
  } {
    const normalizado = texto
      .toLowerCase()
      .normalize('NFD') // separa la letra de su tilde
      .replace(/[̀-ͯ]/g, '') // elimina las tildes
      .replace(/[^a-z0-9]/g, ''); // elimina espacios y signos

    const invertido = [...normalizado].reverse().join('');

    return {
      original: texto,
      normalizado,
      esPalindromo: normalizado === invertido,
    };
  }
}
