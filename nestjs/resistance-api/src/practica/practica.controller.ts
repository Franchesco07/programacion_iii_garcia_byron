import { Body, Controller, Delete, Get, Headers, HttpCode,
  Param, ParseIntPipe, Patch, Post, Put, Query, } from '@nestjs/common';
import { AppService } from '../app.service';
import { PracticaService } from './practica.service';
import { basename } from 'path';

@Controller('practica')
export class PracticaController {
  constructor(private readonly practicaService: PracticaService) {}

  @Get('saludo/:nombre')
  saludar(@Param('nombre') nombre: string): any {
    return this.practicaService.saludar(nombre);
  }

  @Get('suma')
  suma(
    @Query('number1') number1: string,
    @Query('number2') number2: string,
  ): any {
    return this.practicaService.suma(number1, number2);
  }

  @Post('calculadora')
  calculadora(
    @Body() body: { number1: string; number2: string; operacion: string },
  ): any {
    return this.practicaService.calculadora(body);
  }

  @Get('tabla/:numero/:hasta')
  tablaMultiplicar(
    @Param('numero') numero: string,
    @Param('hasta') hasta: string,
  ): any {
    return this.practicaService.tablaMultiplicar(numero, hasta ? hasta : '10');
  }

  @Post('promedio')
  promedio(@Body() body: { numbers: number[] }): any {
    return this.practicaService.promedio(body.numbers);
  }

  @Get('area/:base/:altura')
  calcularArea(
    @Param('base') base: string,
    @Param('altura') altura: string,
  ): any {
    return this.practicaService.calcularArea(base, altura);
  }

  @Post('estudiante')
  promedioEstudiante(
    @Body()
    body: {
      nombre: string;
      apellido: string;
      edad: string;
      nota1: string;
      nota2: string;
      nota3: string;
    },
  ): any {
    return this.practicaService.promedioEstudiante(body);
  }

  // POST /practica/estadisticas  body: { "numeros": [4, 8, 15, 16, 23, 42] }
  @Post('estadisticas')
  @HttpCode(200)
  estadisticas(@Body('numeros') numeros: number[]) {
    return this.practicaService.estadisticas(numeros);
  }

  // GET /practica/fizzbuzz/20
  @Get('fizzbuzz/:hasta')
  fizzbuzz(@Param('hasta', ParseIntPipe) hasta: number) {
    return this.practicaService.fizzBuzz(hasta);
  }

  // POST /practica/palindromo    body: { "texto": "Anita lava la tina" }
  @Post('palindromo')
  @HttpCode(200)
  palindromo(@Body('texto') texto: string) {
    return this.practicaService.esPalindromo(texto ?? '');
  }
}
