import { Controller, Get, Param, Query, Post, Body } from '@nestjs/common';
import { AppService } from '../app.service';
import { PracticaService } from './practica.service';
import { basename } from 'path';

@Controller('practica')
export class PracticaController {

    constructor(private readonly practicaService: PracticaService) { }

    @Get('saludo/:nombre')
    saludar(@Param('nombre') nombre: string): any {
        return this.practicaService.saludar(nombre)
    }

    @Get('suma')
    suma(@Query('number1') number1: string, @Query('number2') number2: string): any {
        return this.practicaService.suma(number1, number2)
    }

    @Post('calculadora')
    calculadora(@Body() body: { number1: string, number2: string, operacion: string }): any {
        return this.practicaService.calculadora(body)

    }

    @Get('tabla/:numero/:hasta')
    tablaMultiplicar(@Param('numero') numero: string,
        @Param('hasta') hasta: string): any {
        return this.practicaService.tablaMultiplicar(numero, hasta ? hasta : "10");
    }

    @Post('promedio')
    promedio(@Body() body: { numbers: number[] }): any {
        return this.practicaService.promedio(body.numbers);
    }

    @Get('area/:base/:altura')
    calcularArea(@Param('base') base: string,
        @Param('altura') altura: string): any {
        return this.practicaService.calcularArea(base, altura);
        }

}