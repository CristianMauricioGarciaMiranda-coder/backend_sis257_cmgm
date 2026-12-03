import { AuthService } from './auth.service.js';
declare class CuentaDto {
    celular: string;
    contrasena: string;
}
declare class NombreDto {
    nombreCompleto: string;
}
export declare class AuthController {
    private readonly auth;
    constructor(auth: AuthService);
    register(body: CuentaDto): Promise<{
        idUsuario: number;
        celular: string;
        nombreCompleto: string | null;
        rol: import("../database/entities/usuario.entity.js").RolUsuario;
        estado: import("../database/entities/usuario.entity.js").EstadoUsuario;
    }>;
    login(body: CuentaDto): Promise<{
        accessToken: string;
        usuario: {
            idUsuario: number;
            celular: string;
            nombreCompleto: string | null;
            rol: import("../database/entities/usuario.entity.js").RolUsuario;
            estado: import("../database/entities/usuario.entity.js").EstadoUsuario;
        };
    }>;
    me(request: {
        user: {
            sub: number;
        };
    }): Promise<{
        idUsuario: number;
        celular: string;
        nombreCompleto: string | null;
        rol: import("../database/entities/usuario.entity.js").RolUsuario;
        estado: import("../database/entities/usuario.entity.js").EstadoUsuario;
    }>;
    completeName(request: {
        user: {
            sub: number;
        };
    }, body: NombreDto): Promise<{
        idUsuario: number;
        celular: string;
        nombreCompleto: string | null;
        rol: import("../database/entities/usuario.entity.js").RolUsuario;
        estado: import("../database/entities/usuario.entity.js").EstadoUsuario;
    }>;
}
export {};
