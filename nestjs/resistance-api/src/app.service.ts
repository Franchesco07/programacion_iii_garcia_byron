import { Injectable } from '@nestjs/common';
import { reportUnhandledError } from 'rxjs/internal/util/reportUnhandledError';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Byron García!';
  }

  getHealth(): any {
    return {
      service: 'resitance-api',
      autor: 'Doc. Byron García',
      version: '0.0.1'
    };
  }
  createRegistroAlumnos(): any {
    return {
      nombre: 'Koyt',
      apelldio: 'Ing. Byron García',
      carrera: 'Piloto'
    }
  }

  getUsuarioByid(id: string): any {
    return {
      id: id,
      nombre: 'Koyt, con 10',
      apellido: 'Kovio',
      carrera: 'Piloto'
    }
  }

  getOrdenes(estado: string, pagado: string): any {
    return {
      estado: estado,
      pagado: pagado
    }
  }

  crearPerfil(data: any): any {
    return {
      mensaje: "Registro Incluido",
      nombre: data.nombre,
      apellido: data.apellido,
      edad: data.edad
    }
  }
  modificarPerfil(id: string, data: any): any {
    return {
      mensaje: "Registro Modificado",
      id: id,
      nombre: data.nombre,
      apellido: data.apellido,
      edad: data.edad
    }
  }

  modificarEdadPerfil(data: any, id: string): any {
    return {
      mensaje: "Registro Modificado",
      id: id,
      nombre: 'Byron Franchesco',
      apellido: 'García Rezabala ',
      edad: data.edad
    };

  }

  borrarPerfil(id: string): any {
    return{
      mensaje: "Registro Eliminado Satisfecho",
      id: id,
      nombre: "Franchesco",
      apellido: "García",
      edad: 28

    }
  }

}

