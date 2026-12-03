var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsuariosService } from '../usuarios/usuarios.service.js';
let AuthService = class AuthService {
    usuarios;
    jwt;
    constructor(usuarios, jwt) {
        this.usuarios = usuarios;
        this.jwt = jwt;
    }
    async register(celular, contrasena) { return this.usuarios.register(celular, contrasena); }
    async login(celular, contrasena) { const usuario = await this.usuarios.login(celular, contrasena); return { accessToken: await this.jwt.signAsync({ sub: usuario.idUsuario, rol: usuario.rol }), usuario: this.usuarios.publico(usuario) }; }
    me(idUsuario) { return this.usuarios.byId(idUsuario).then((usuario) => this.usuarios.publico(usuario)); }
    completeName(idUsuario, nombreCompleto) { return this.usuarios.completeName(idUsuario, nombreCompleto); }
};
AuthService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [UsuariosService, JwtService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map