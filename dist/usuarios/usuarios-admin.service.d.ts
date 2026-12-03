import { Repository } from 'typeorm';
import { PedidoModelo } from '../database/entities/pedido.entity.js';
import { SancionModelo } from '../database/entities/sancion.entity.js';
import { RolUsuario, UsuarioModelo } from '../database/entities/usuario.entity.js';
export declare class UsuariosAdminService {
    private readonly usuarios;
    private readonly pedidos;
    private readonly sanciones;
    constructor(usuarios: Repository<UsuarioModelo>, pedidos: Repository<PedidoModelo>, sanciones: Repository<SancionModelo>);
    list(buscar?: string, rol?: RolUsuario): Promise<UsuarioModelo[]>;
    one(id: number): Promise<UsuarioModelo>;
    orders(id: number, solicitanteRol?: RolUsuario): Promise<{
        idPedido: number;
        fechaCompra: Date;
        fechaEntrega: string;
        horaEntrega: string;
        modalidad: import("../database/entities/pedido.entity.js").ModalidadPedido;
        total: string;
        estado: import("../database/entities/pedido.entity.js").EstadoPedido;
        detalles: {
            cantidad: any;
            nombrePresentacion: any;
            subtotal: any;
        }[];
    }[]>;
    create(data: {
        celular: string;
        contrasena: string;
        rol: RolUsuario;
    }): Promise<UsuarioModelo>;
    suspend(id: number, motivo: string, admin: number): Promise<SancionModelo>;
    ban(id: number, motivo: string, admin: number, idPedido?: number): Promise<SancionModelo>;
    lift(id: number): Promise<UsuarioModelo>;
}
