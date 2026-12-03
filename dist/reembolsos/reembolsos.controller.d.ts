import { ReembolsosService } from './reembolsos.service.js';
export declare class ReembolsosController {
    private readonly reembolsos;
    constructor(reembolsos: ReembolsosService);
    list(): Promise<import("../database/entities/reembolso.entity.js").ReembolsoModelo[]>;
    realize(request: {
        user: {
            sub: number;
        };
    }, id: number): Promise<import("../database/entities/pedido.entity.js").PedidoModelo>;
}
