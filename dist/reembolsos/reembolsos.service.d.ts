import { DataSource, Repository } from 'typeorm';
import { PedidoModelo } from '../database/entities/pedido.entity.js';
import { ReembolsoModelo } from '../database/entities/reembolso.entity.js';
export declare class ReembolsosService {
    private readonly dataSource;
    private readonly reembolsos;
    constructor(dataSource: DataSource, reembolsos: Repository<ReembolsoModelo>);
    private fail;
    request(idCliente: number, idPedido: number): Promise<{
        pedido: PedidoModelo;
        aviso: string | undefined;
    }>;
    private isRefundHours;
    list(estado?: string): Promise<ReembolsoModelo[]>;
    realize(idReembolso: number, idGestor: number): Promise<PedidoModelo>;
}
