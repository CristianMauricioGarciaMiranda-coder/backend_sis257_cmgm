import { UsuarioModelo } from './usuario.entity.js';
import { CapacidadDiaModelo } from './capacidad-dia.entity.js';
export declare enum TipoPedido {
    NORMAL = "normal",
    PERSONALIZADO = "personalizado"
}
export declare enum EstadoPedido {
    PENDIENTE_PAGO = "pendiente_pago",
    PAGADO = "pagado",
    NO_PAGADO = "no_pagado",
    CANCELADO = "cancelado",
    REEMBOLSO_SOLICITADO = "reembolso_solicitado",
    REEMBOLSADO = "reembolsado",
    ENTREGADO = "entregado"
}
export declare enum ModalidadPedido {
    DOMICILIO = "domicilio",
    RETIRO = "retiro"
}
export declare class PedidoModelo {
    idPedido: number;
    cliente: UsuarioModelo;
    creador: UsuarioModelo | null;
    tipo: TipoPedido;
    fechaCompra: Date;
    capacidadDia: CapacidadDiaModelo;
    horaEntrega: string;
    modalidad: ModalidadPedido;
    direccionEntrega: string | null;
    costoDomicilio: string;
    total: string;
    puntosTotal: number;
    estado: EstadoPedido;
    limitePago: Date;
    listo: boolean;
    fechaCancelacion: Date | null;
    detalles: any[];
    pago: any;
    reembolso: any;
}
