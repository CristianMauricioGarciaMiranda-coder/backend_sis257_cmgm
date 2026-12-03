import { ReportesService } from './reportes.service.js';
export declare class ReportesController {
    private readonly reportes;
    constructor(reportes: ReportesService);
    sales(desde: string, hasta: string): Promise<{
        totalCobrado: string;
        totalReembolsos: string;
        neto: string;
    }>;
    detail(desde: string, hasta: string, estado?: string, idCliente?: string): Promise<import("../database/entities/pedido.entity.js").PedidoModelo[]>;
}
