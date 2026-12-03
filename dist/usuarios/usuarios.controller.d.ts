import { RolUsuario } from '../database/entities/usuario.entity.js';
import { UsuariosAdminService } from './usuarios-admin.service.js';
declare class CuentaStaffDto {
    celular: string;
    contrasena: string;
    rol: RolUsuario;
}
declare class MotivoDto {
    motivo: string;
    idPedido?: number;
}
export declare class UsuariosController {
    private readonly service;
    constructor(service: UsuariosAdminService);
    list(req: {
        user: {
            rol: RolUsuario;
        };
    }, buscar?: string, rol?: RolUsuario): Promise<import("../database/entities/usuario.entity.js").UsuarioModelo[]>;
    one(id: number): Promise<import("../database/entities/usuario.entity.js").UsuarioModelo>;
    orders(req: {
        user: {
            rol: RolUsuario;
        };
    }, id: number): Promise<{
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
    create(body: CuentaStaffDto): Promise<import("../database/entities/usuario.entity.js").UsuarioModelo>;
    suspend(req: {
        user: {
            sub: number;
        };
    }, id: number, body: MotivoDto): Promise<import("../database/entities/sancion.entity.js").SancionModelo>;
    ban(req: {
        user: {
            sub: number;
        };
    }, id: number, body: MotivoDto): Promise<import("../database/entities/sancion.entity.js").SancionModelo>;
    lift(id: number): Promise<import("../database/entities/usuario.entity.js").UsuarioModelo>;
}
export {};
