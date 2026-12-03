var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { UsuarioModelo } from '../database/entities/usuario.entity.js';
import { UsuariosService } from './usuarios.service.js';
import { UsuariosAdminService } from './usuarios-admin.service.js';
import { UsuariosController } from './usuarios.controller.js';
import { PedidoModelo } from '../database/entities/pedido.entity.js';
import { SancionModelo } from '../database/entities/sancion.entity.js';
let UsuariosModule = class UsuariosModule {
};
UsuariosModule = __decorate([
    Module({ imports: [ConfigModule, JwtModule.registerAsync({ imports: [ConfigModule], inject: [ConfigService], useFactory: (config) => ({ secret: config.getOrThrow('JWT_SECRET') }) }), TypeOrmModule.forFeature([UsuarioModelo, PedidoModelo, SancionModelo])], controllers: [UsuariosController], providers: [UsuariosService, UsuariosAdminService, JwtAuthGuard, RolesGuard], exports: [UsuariosService] })
], UsuariosModule);
export { UsuariosModule };
//# sourceMappingURL=usuarios.module.js.map