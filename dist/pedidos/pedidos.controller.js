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
import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { RolUsuario } from '../database/entities/usuario.entity.js';
import { CreatePedidoDto, CreatePedidoPersonalizadoDto } from './dto/create-pedido.dto.js';
import { PedidosService } from './pedidos.service.js';
let PedidosController = class PedidosController {
    pedidos;
    constructor(pedidos) {
        this.pedidos = pedidos;
    }
    create(request, body) { return this.pedidos.create(request.user.sub, body); }
    mine(request) { return this.pedidos.mine(request.user.sub); }
    mineOne(request, id) { return this.pedidos.mineOne(request.user.sub, id); }
    cancel(request, id) { return this.pedidos.cancel(request.user.sub, id); }
    refund(request, id) { return this.pedidos.requestRefund(request.user.sub, id); }
    list(fechaEntrega, estado) { return this.pedidos.list(fechaEntrega, estado); }
    one(id) { return this.pedidos.one(id); }
    personalized(request, body) { return this.pedidos.createPersonalized(request.user.sub, body); }
    ready(id) { return this.pedidos.markReady(id); }
    delivered(id) { return this.pedidos.markDelivered(id); }
};
__decorate([
    Post(),
    Roles(RolUsuario.CLIENTE),
    __param(0, Req()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, CreatePedidoDto]),
    __metadata("design:returntype", void 0)
], PedidosController.prototype, "create", null);
__decorate([
    Get('mis'),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PedidosController.prototype, "mine", null);
__decorate([
    Get('mis/:id'),
    __param(0, Req()),
    __param(1, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", void 0)
], PedidosController.prototype, "mineOne", null);
__decorate([
    Post(':id/cancelar'),
    Roles(RolUsuario.CLIENTE),
    __param(0, Req()),
    __param(1, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", void 0)
], PedidosController.prototype, "cancel", null);
__decorate([
    Post(':id/reembolso'),
    Roles(RolUsuario.CLIENTE),
    __param(0, Req()),
    __param(1, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", void 0)
], PedidosController.prototype, "refund", null);
__decorate([
    Get(),
    UseGuards(RolesGuard),
    Roles(RolUsuario.EMPLEADO, RolUsuario.ADMINISTRADOR),
    __param(0, Query('fechaEntrega')),
    __param(1, Query('estado')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], PedidosController.prototype, "list", null);
__decorate([
    Get(':id'),
    UseGuards(RolesGuard),
    Roles(RolUsuario.EMPLEADO, RolUsuario.ADMINISTRADOR),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PedidosController.prototype, "one", null);
__decorate([
    Post('personalizado'),
    UseGuards(RolesGuard),
    Roles(RolUsuario.EMPLEADO, RolUsuario.ADMINISTRADOR),
    __param(0, Req()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, CreatePedidoPersonalizadoDto]),
    __metadata("design:returntype", void 0)
], PedidosController.prototype, "personalized", null);
__decorate([
    Patch(':id/listo'),
    UseGuards(RolesGuard),
    Roles(RolUsuario.EMPLEADO, RolUsuario.ADMINISTRADOR),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PedidosController.prototype, "ready", null);
__decorate([
    Patch(':id/entregado'),
    UseGuards(RolesGuard),
    Roles(RolUsuario.EMPLEADO, RolUsuario.ADMINISTRADOR),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PedidosController.prototype, "delivered", null);
PedidosController = __decorate([
    Controller('pedidos'),
    UseGuards(JwtAuthGuard),
    __metadata("design:paramtypes", [PedidosService])
], PedidosController);
export { PedidosController };
//# sourceMappingURL=pedidos.controller.js.map