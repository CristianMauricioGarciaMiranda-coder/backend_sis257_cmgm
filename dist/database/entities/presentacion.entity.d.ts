import { ProductoModelo } from './producto.entity.js';
export declare class PresentacionModelo {
    idPresentacion: number;
    producto: ProductoModelo;
    nombre: string;
    descripcion: string | null;
    cantidadPersonas: number | null;
    precio: string | null;
    puntos: number;
    activa: boolean;
}
