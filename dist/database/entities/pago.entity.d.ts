import type { PedidoModelo } from './pedido.entity.js';
import { UsuarioModelo } from './usuario.entity.js';
export declare enum EstadoPago {
    PENDIENTE = "pendiente",
    VERIFICADO = "verificado",
    NO_LLEGO = "no_llego"
}
export declare class PagoModelo {
    idPago: number;
    pedido: PedidoModelo;
    monto: string;
    comprobanteRecibido: boolean;
    fechaComprobante: Date | null;
    estado: EstadoPago;
    fechaVerificacion: Date | null;
    verificador: UsuarioModelo | null;
    observacion: string | null;
}
