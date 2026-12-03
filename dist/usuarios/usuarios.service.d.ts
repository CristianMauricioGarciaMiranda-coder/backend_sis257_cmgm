import { Repository } from 'typeorm';
import { EstadoUsuario, RolUsuario, UsuarioModelo } from '../database/entities/usuario.entity.js';
export declare class UsuariosService {
    private readonly usuarios;
    constructor(usuarios: Repository<UsuarioModelo>);
    publico(usuario: UsuarioModelo): {
        idUsuario: number;
        celular: string;
        nombreCompleto: string | null;
        rol: RolUsuario;
        estado: EstadoUsuario;
    };
    register(celular: string, contrasena: string): Promise<{
        idUsuario: number;
        celular: string;
        nombreCompleto: string | null;
        rol: RolUsuario;
        estado: EstadoUsuario;
    }>;
    login(celular: string, contrasena: string): Promise<UsuarioModelo>;
    byId(idUsuario: number): Promise<UsuarioModelo>;
    completeName(idUsuario: number, nombreCompleto: string): Promise<{
        idUsuario: number;
        celular: string;
        nombreCompleto: string | null;
        rol: RolUsuario;
        estado: EstadoUsuario;
    }>;
}
