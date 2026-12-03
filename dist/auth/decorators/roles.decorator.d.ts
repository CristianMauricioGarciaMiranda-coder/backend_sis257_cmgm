import { RolUsuario } from '../../database/entities/usuario.entity.js';
export declare const ROLES = "roles";
export declare const Roles: (...roles: RolUsuario[]) => import("@nestjs/common").CustomDecorator<string>;
