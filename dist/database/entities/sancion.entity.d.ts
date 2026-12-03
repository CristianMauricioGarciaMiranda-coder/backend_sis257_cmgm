import { UsuarioModelo } from './usuario.entity.js';
export declare enum TipoSancion {
    SUSPENSION = "suspension",
    BANEO = "baneo"
}
export declare class SancionModelo {
    idSancion: number;
    usuario: UsuarioModelo;
    idPedido: number | null;
    administrador: UsuarioModelo | null;
    tipo: TipoSancion;
    motivo: string;
    fechaInicio: Date;
    fechaFin: Date | null;
    activa: boolean;
}
