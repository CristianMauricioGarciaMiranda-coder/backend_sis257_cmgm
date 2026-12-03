import { PagosService } from './pagos.service.js';
declare class VerificarPagoDto {
    comprobanteRecibido?: boolean;
    observacion?: string;
}
export declare class PagosController {
    private readonly pagos;
    constructor(pagos: PagosService);
    verify(request: {
        user: {
            sub: number;
        };
    }, id: number, body: VerificarPagoDto): Promise<import("../database/entities/pedido.entity.js").PedidoModelo>;
    noPayment(request: {
        user: {
            sub: number;
        };
    }, id: number): Promise<import("../database/entities/pedido.entity.js").PedidoModelo>;
    reactivate(request: {
        user: {
            sub: number;
        };
    }, id: number): Promise<import("../database/entities/pedido.entity.js").PedidoModelo>;
}
export {};
