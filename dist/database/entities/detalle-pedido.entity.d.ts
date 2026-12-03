import { PedidoModelo } from './pedido.entity.js';
import { PresentacionModelo } from './presentacion.entity.js';
export declare class DetallePedidoModelo {
    idDetalle: number;
    pedido: PedidoModelo;
    presentacion: PresentacionModelo;
    cantidad: number;
    precioUnitario: string;
    puntosUnitario: number;
    subtotal: string;
    descripcionPersonalizada: string | null;
}
