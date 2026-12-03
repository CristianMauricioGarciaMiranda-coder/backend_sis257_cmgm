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
import { Body, Controller, Get, Param, Put, Query, UseGuards } from '@nestjs/common';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { RolUsuario } from '../database/entities/usuario.entity.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CapacidadService } from './capacidad.service.js';
let CapacidadController = class CapacidadController {
    capacidad;
    constructor(capacidad) {
        this.capacidad = capacidad;
    }
    availability(desde, hasta) {
        return this.capacidad.availability(desde, hasta);
    }
    list(desde, hasta) {
        return this.capacidad.list(desde, hasta);
    }
    update(fecha, body) { return this.capacidad.update(fecha, body.puntosLimite); }
};
__decorate([
    Get('disponibilidad'),
    UseGuards(JwtAuthGuard),
    __param(0, Query('desde')),
    __param(1, Query('hasta')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], CapacidadController.prototype, "availability", null);
__decorate([
    Get(),
    UseGuards(JwtAuthGuard),
    __param(0, Query('desde')),
    __param(1, Query('hasta')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], CapacidadController.prototype, "list", null);
__decorate([
    Put(':fecha'),
    UseGuards(RolesGuard),
    Roles(RolUsuario.ADMINISTRADOR),
    __param(0, Param('fecha')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], CapacidadController.prototype, "update", null);
CapacidadController = __decorate([
    Controller('capacidad'),
    __metadata("design:paramtypes", [CapacidadService])
], CapacidadController);
export { CapacidadController };
//# sourceMappingURL=capacidad.controller.js.map