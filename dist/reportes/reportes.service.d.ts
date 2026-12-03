import { Repository } from 'typeorm';
import { PedidoModelo } from '../database/entities/pedido.entity.js';
import { ReembolsoModelo } from '../database/entities/reembolso.entity.js';
export declare class ReportesService {
    private readonly pedidos;
    private readonly reembolsos;
    constructor(pedidos: Repository<PedidoModelo>, reembolsos: Repository<ReembolsoModelo>);
    private range;
    sales(desde?: string, hasta?: string): Promise<{
        totalCobrado: string;
        totalReembolsos: string;
        neto: string;
    }>;
    detail(desde?: string, hasta?: string, estado?: string, idCliente?: number): Promise<PedidoModelo[]>;
}
