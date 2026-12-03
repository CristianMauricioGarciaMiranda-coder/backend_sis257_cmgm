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
import { Body, Controller, Get, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { IsByteLength, IsString, Matches } from 'class-validator';
import { AuthPublic } from './decorators/auth-public.decorator.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { AuthService } from './auth.service.js';
class CuentaDto {
    celular;
    contrasena;
}
__decorate([
    IsString(),
    Matches(/^[67]\d{7}$/),
    __metadata("design:type", String)
], CuentaDto.prototype, "celular", void 0);
__decorate([
    IsString(),
    IsByteLength(8, 72),
    __metadata("design:type", String)
], CuentaDto.prototype, "contrasena", void 0);
class NombreDto {
    nombreCompleto;
}
__decorate([
    IsString(),
    __metadata("design:type", String)
], NombreDto.prototype, "nombreCompleto", void 0);
let AuthController = class AuthController {
    auth;
    constructor(auth) {
        this.auth = auth;
    }
    register(body) { return this.auth.register(body.celular, body.contrasena); }
    login(body) { return this.auth.login(body.celular, body.contrasena); }
    me(request) { return this.auth.me(request.user.sub); }
    completeName(request, body) { return this.auth.completeName(request.user.sub, body.nombreCompleto); }
};
__decorate([
    Post('register'),
    AuthPublic(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CuentaDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "register", null);
__decorate([
    Post('login'),
    AuthPublic(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CuentaDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "login", null);
__decorate([
    Get('me'),
    UseGuards(JwtAuthGuard),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "me", null);
__decorate([
    Patch('nombre'),
    UseGuards(JwtAuthGuard),
    __param(0, Req()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, NombreDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "completeName", null);
AuthController = __decorate([
    Controller('auth'),
    __metadata("design:paramtypes", [AuthService])
], AuthController);
export { AuthController };
//# sourceMappingURL=auth.controller.js.map