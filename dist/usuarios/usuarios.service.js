var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { ConflictException, ForbiddenException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { compare, hash } from 'bcryptjs';
import { Repository } from 'typeorm';
import { EstadoUsuario, RolUsuario, UsuarioModelo } from '../database/entities/usuario.entity.js';
let UsuariosService = class UsuariosService {
    usuarios;
    constructor(usuarios) {
        this.usuarios = usuarios;
    }
    publico(usuario) { return { idUsuario: usuario.idUsuario, celular: usuario.celular, nombreCompleto: usuario.nombreCompleto, rol: usuario.rol, estado: usuario.estado }; }
    async register(celular, contrasena) {
        const existente = await this.usuarios.findOneBy({ celular });
        if (existente?.estado === EstadoUsuario.BANEADO)
            throw new ForbiddenException('No es posible registrar ese número.');
        if (existente)
            throw new ConflictException({ codigo: 'CELULAR_YA_REGISTRADO', message: 'Este número ya está registrado. Si olvidaste tu contraseña, escribe a soporte de Miskila.' });
        return this.publico(await this.usuarios.save(this.usuarios.create({ celular, contrasena: await hash(contrasena, 12), rol: RolUsuario.CLIENTE, estado: EstadoUsuario.ACTIVO, nombreCompleto: null })));
    }
    async login(celular, contrasena) {
        const usuario = await this.usuarios.findOneBy({ celular });
        if (!usuario || !(await compare(contrasena, usuario.contrasena)))
            throw new UnauthorizedException('Celular o contraseña incorrectos');
        return usuario;
    }
    async byId(idUsuario) { const usuario = await this.usuarios.findOneBy({ idUsuario }); if (!usuario)
        throw new NotFoundException('La cuenta ya no existe'); return usuario; }
    async completeName(idUsuario, nombreCompleto) { const usuario = await this.byId(idUsuario); usuario.nombreCompleto = nombreCompleto.trim(); return this.publico(await this.usuarios.save(usuario)); }
};
UsuariosService = __decorate([
    Injectable(),
    __param(0, InjectRepository(UsuarioModelo)),
    __metadata("design:paramtypes", [Repository])
], UsuariosService);
export { UsuariosService };
//# sourceMappingURL=usuarios.service.js.map