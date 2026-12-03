import { DataSource, Repository } from 'typeorm';
import { EstadoPedido, ModalidadPedido, PedidoModelo } from '../database/entities/pedido.entity.js';
import { CapacidadService } from '../capacidad/capacidad.service.js';
import { CreatePedidoDto, CreatePedidoPersonalizadoDto } from './dto/create-pedido.dto.js';
import { ReembolsosService } from '../reembolsos/reembolsos.service.js';
export declare class PedidosService {
    private readonly dataSource;
    private readonly pedidos;
    private readonly capacidad;
    private readonly reembolsos;
    constructor(dataSource: DataSource, pedidos: Repository<PedidoModelo>, capacidad: CapacidadService, reembolsos: ReembolsosService);
    private now;
    private businessParts;
    private isPurchaseOpen;
    private fail;
    private validateSchedule;
    private findClient;
    create(idCliente: number, dto: CreatePedidoDto): Promise<{
        pedido: PedidoModelo;
        mensaje: string;
    }>;
    createPersonalized(idCreador: number, dto: CreatePedidoPersonalizadoDto): Promise<{
        pedido: PedidoModelo;
        mensaje: string;
    }>;
    private createOrder;
    private customerView;
    private remaining;
    mine(idCliente: number): Promise<{
        idPedido: number;
        fechaCompra: Date;
        fechaEntrega: string;
        horaEntrega: string;
        modalidad: ModalidadPedido;
        direccionEntrega: string | null;
        costoDomicilio: string;
        total: string;
        estado: EstadoPedido;
        mensajeTiempo: string;
    }[]>;
    mineOne(idCliente: number, idPedido: number): Promise<{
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
        modalidad: ModalidadPedido;
        direccionEntrega: string | null;
        costoDomicilio: string;
        total: string;
        estado: EstadoPedido;
        mensajeTiempo: string;
    }>;
    list(fechaEntrega?: string, estado?: string): Promise<PedidoModelo[]>;
    one(idPedido: number): Promise<PedidoModelo>;
    markReady(idPedido: number): Promise<PedidoModelo>;
    markDelivered(idPedido: number): Promise<PedidoModelo>;
    cancel(idCliente: number, idPedido: number): Promise<{
        idPedido: number;
        fechaCompra: Date;
        fechaEntrega: string;
        horaEntrega: string;
        modalidad: ModalidadPedido;
        direccionEntrega: string | null;
        costoDomicilio: string;
        total: string;
        estado: EstadoPedido;
        mensajeTiempo: string;
    }>;
    requestRefund(idCliente: number, idPedido: number): Promise<{
        pedido: PedidoModelo;
        aviso: string | undefined;
    }>;
}
