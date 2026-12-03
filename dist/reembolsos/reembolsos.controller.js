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
import { Controller, Get, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { RolUsuario } from '../database/entities/usuario.entity.js';
import { ReembolsosService } from './reembolsos.service.js';
let ReembolsosController = class ReembolsosController {
    reembolsos;
    constructor(reembolsos) {
        this.reembolsos = reembolsos;
    }
    list() { return this.reembolsos.list(); }
    realize(request, id) { return this.reembolsos.realize(id, request.user.sub); }
};
__decorate([
    Get(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReembolsosController.prototype, "list", null);
__decorate([
    Post(':id/realizar'),
    __param(0, Req()),
    __param(1, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", void 0)
], ReembolsosController.prototype, "realize", null);
ReembolsosController = __decorate([
    Controller('reembolsos'),
    UseGuards(JwtAuthGuard, RolesGuard),
    Roles(RolUsuario.ADMINISTRADOR),
    __metadata("design:paramtypes", [ReembolsosService])
], ReembolsosController);
export { ReembolsosController };
//# sourceMappingURL=reembolsos.controller.js.map