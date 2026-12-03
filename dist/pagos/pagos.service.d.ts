import { DataSource, Repository } from 'typeorm';
import { PagoModelo } from '../database/entities/pago.entity.js';
import { PedidoModelo } from '../database/entities/pedido.entity.js';
import { CapacidadService } from '../capacidad/capacidad.service.js';
export declare class PagosService {
    private readonly dataSource;
    private readonly pagos;
    private readonly capacidad;
    constructor(dataSource: DataSource, pagos: Repository<PagoModelo>, capacidad: CapacidadService);
    private fail;
    private find;
    verify(idPedido: number, idAdmin: number, data: {
        comprobanteRecibido?: boolean;
        observacion?: string;
    }): Promise<PedidoModelo>;
    noPayment(idPedido: number, idAdmin: number): Promise<PedidoModelo>;
    reactivate(idPedido: number, idAdmin: number): Promise<PedidoModelo>;
}
