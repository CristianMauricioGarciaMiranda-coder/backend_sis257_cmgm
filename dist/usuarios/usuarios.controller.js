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
import { Body, Controller, Get, Param, ParseIntPipe, Post, Query, Req, UseGuards } from '@nestjs/common';
import { IsIn, IsOptional, IsString, Matches, MaxLength } from 'class-validator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { RolUsuario } from '../database/entities/usuario.entity.js';
import { UsuariosAdminService } from './usuarios-admin.service.js';
class CuentaStaffDto {
    celular;
    contrasena;
    rol;
}
__decorate([
    Matches(/^[67]\d{7}$/),
    __metadata("design:type", String)
], CuentaStaffDto.prototype, "celular", void 0);
__decorate([
    IsString(),
    __metadata("design:type", String)
], CuentaStaffDto.prototype, "contrasena", void 0);
__decorate([
    IsIn([RolUsuario.EMPLEADO, RolUsuario.ADMINISTRADOR]),
    __metadata("design:type", String)
], CuentaStaffDto.prototype, "rol", void 0);
class MotivoDto {
    motivo;
    idPedido;
}
__decorate([
    IsString(),
    MaxLength(200),
    __metadata("design:type", String)
], MotivoDto.prototype, "motivo", void 0);
__decorate([
    IsOptional(),
    __metadata("design:type", Number)
], MotivoDto.prototype, "idPedido", void 0);
let UsuariosController = class UsuariosController {
    service;
    constructor(service) {
        this.service = service;
    }
    list(req, buscar, rol) {
        return this.service.list(buscar, req.user.rol === RolUsuario.EMPLEADO ? RolUsuario.CLIENTE : rol);
    }
    one(id) { return this.service.one(id); }
    orders(req, id) {
        return this.service.orders(id, req.user.rol);
    }
    create(body) { return this.service.create(body); }
    suspend(req, id, body) { return this.service.suspend(id, body.motivo, req.user.sub); }
    ban(req, id, body) { return this.service.ban(id, body.motivo, req.user.sub, body.idPedido); }
    lift(id) { return this.service.lift(id); }
};
__decorate([
    Get(),
    Roles(RolUsuario.EMPLEADO, RolUsuario.ADMINISTRADOR),
    __param(0, Req()),
    __param(1, Query('buscar')),
    __param(2, Query('rol')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "list", null);
__decorate([
    Get(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "one", null);
__decorate([
    Get(':id/pedidos'),
    Roles(RolUsuario.EMPLEADO, RolUsuario.ADMINISTRADOR),
    __param(0, Req()),
    __param(1, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "orders", null);
__decorate([
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CuentaStaffDto]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "create", null);
__decorate([
    Post(':id/suspender'),
    __param(0, Req()),
    __param(1, Param('id', ParseIntPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number, MotivoDto]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "suspend", null);
__decorate([
    Post(':id/banear'),
    __param(0, Req()),
    __param(1, Param('id', ParseIntPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number, MotivoDto]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "ban", null);
__decorate([
    Post(':id/levantar-suspension'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "lift", null);
UsuariosController = __decorate([
    Controller('usuarios'),
    UseGuards(JwtAuthGuard, RolesGuard),
    Roles(RolUsuario.ADMINISTRADOR),
    __metadata("design:paramtypes", [UsuariosAdminService])
], UsuariosController);
export { UsuariosController };
//# sourceMappingURL=usuarios.controller.js.map