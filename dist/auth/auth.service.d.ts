import { JwtService } from '@nestjs/jwt';
import { UsuariosService } from '../usuarios/usuarios.service.js';
export declare class AuthService {
    private readonly usuarios;
    private readonly jwt;
    constructor(usuarios: UsuariosService, jwt: JwtService);
    register(celular: string, contrasena: string): Promise<{
        idUsuario: number;
        celular: string;
        nombreCompleto: string | null;
        rol: import("../database/entities/usuario.entity.js").RolUsuario;
        estado: import("../database/entities/usuario.entity.js").EstadoUsuario;
    }>;
    login(celular: string, contrasena: string): Promise<{
        accessToken: string;
        usuario: {
            idUsuario: number;
            celular: string;
            nombreCompleto: string | null;
            rol: import("../database/entities/usuario.entity.js").RolUsuario;
            estado: import("../database/entities/usuario.entity.js").EstadoUsuario;
        };
    }>;
    me(idUsuario: number): Promise<{
        idUsuario: number;
        celular: string;
        nombreCompleto: string | null;
        rol: import("../database/entities/usuario.entity.js").RolUsuario;
        estado: import("../database/entities/usuario.entity.js").EstadoUsuario;
    }>;
    completeName(idUsuario: number, nombreCompleto: string): Promise<{
        idUsuario: number;
        celular: string;
        nombreCompleto: string | null;
        rol: import("../database/entities/usuario.entity.js").RolUsuario;
        estado: import("../database/entities/usuario.entity.js").EstadoUsuario;
    }>;
}
