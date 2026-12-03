import type { PedidoModelo } from './pedido.entity.js';
import { UsuarioModelo } from './usuario.entity.js';
export declare enum EstadoReembolso {
    SOLICITADO = "solicitado",
    REALIZADO = "realizado"
}
export declare class ReembolsoModelo {
    idReembolso: number;
    pedido: PedidoModelo;
    monto: string;
    estado: EstadoReembolso;
    fechaSolicitud: Date;
    fechaRealizado: Date | null;
    gestor: UsuarioModelo | null;
    observacion: string | null;
}
