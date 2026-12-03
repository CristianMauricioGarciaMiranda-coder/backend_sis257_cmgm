import { CreatePedidoDto, CreatePedidoPersonalizadoDto } from './dto/create-pedido.dto.js';
import { PedidosService } from './pedidos.service.js';
export declare class PedidosController {
    private readonly pedidos;
    constructor(pedidos: PedidosService);
    create(request: {
        user: {
            sub: number;
        };
    }, body: CreatePedidoDto): Promise<{
        pedido: import("../database/entities/pedido.entity.js").PedidoModelo;
        mensaje: string;
    }>;
    mine(request: {
        user: {
            sub: number;
        };
    }): Promise<{
        idPedido: number;
        fechaCompra: Date;
        fechaEntrega: string;
        horaEntrega: string;
        modalidad: import("../database/entities/pedido.entity.js").ModalidadPedido;
        direccionEntrega: string | null;
        costoDomicilio: string;
        total: string;
        estado: import("../database/entities/pedido.entity.js").EstadoPedido;
        mensajeTiempo: string;
    }[]>;
    mineOne(request: {
        user: {
            sub: number;
        };
    }, id: number): Promise<{
        detalles: {
            idDetalle: any;
            nombrePresentacion: any;
            cantidadPersonas: any;
            cantidad: any;
            precioUnitario: any;
            subtotal: any;
            descripcionPersonalizada: any;
        }[];
        reembolso: {
            estado: any;
            monto: any;
            fechaSolicitud: any;
            fechaRealizado: any;
        } | null;
        idPedido: number;
        fechaCompra: Date;
        fechaEntrega: string;
        horaEntrega: string;
        modalidad: import("../database/entities/pedido.entity.js").ModalidadPedido;
        direccionEntrega: string | null;
        costoDomicilio: string;
        total: string;
        estado: import("../database/entities/pedido.entity.js").EstadoPedido;
        mensajeTiempo: string;
    }>;
    cancel(request: {
        user: {
            sub: number;
        };
    }, id: number): Promise<{
        idPedido: number;
        fechaCompra: Date;
        fechaEntrega: string;
        horaEntrega: string;
        modalidad: import("../database/entities/pedido.entity.js").ModalidadPedido;
        direccionEntrega: string | null;
        costoDomicilio: string;
        total: string;
        estado: import("../database/entities/pedido.entity.js").EstadoPedido;
        mensajeTiempo: string;
    }>;
    refund(request: {
        user: {
            sub: number;
        };
    }, id: number): Promise<{
        pedido: import("../database/entities/pedido.entity.js").PedidoModelo;
        aviso: string | undefined;
    }>;
    list(fechaEntrega?: string, estado?: string): Promise<import("../database/entities/pedido.entity.js").PedidoModelo[]>;
    one(id: number): Promise<import("../database/entities/pedido.entity.js").PedidoModelo>;
    personalized(request: {
        user: {
            sub: number;
        };
    }, body: CreatePedidoPersonalizadoDto): Promise<{
        pedido: import("../database/entities/pedido.entity.js").PedidoModelo;
        mensaje: string;
    }>;
    ready(id: number): Promise<import("../database/entities/pedido.entity.js").PedidoModelo>;
    delivered(id: number): Promise<import("../database/entities/pedido.entity.js").PedidoModelo>;
}
