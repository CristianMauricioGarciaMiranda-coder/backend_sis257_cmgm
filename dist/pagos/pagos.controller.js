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
import { Body, Controller, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { IsBoolean, IsOptional, IsString } from 'class-validator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { RolUsuario } from '../database/entities/usuario.entity.js';
import { PagosService } from './pagos.service.js';
class VerificarPagoDto {
    comprobanteRecibido;
    observacion;
}
__decorate([
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], VerificarPagoDto.prototype, "comprobanteRecibido", void 0);
__decorate([
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], VerificarPagoDto.prototype, "observacion", void 0);
let PagosController = class PagosController {
    pagos;
    constructor(pagos) {
        this.pagos = pagos;
    }
    verify(request, id, body) { return this.pagos.verify(id, request.user.sub, body); }
    noPayment(request, id) { return this.pagos.noPayment(id, request.user.sub); }
    reactivate(request, id) { return this.pagos.reactivate(id, request.user.sub); }
};
__decorate([
    Post(':id/pago/verificar'),
    __param(0, Req()),
    __param(1, Param('id', ParseIntPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number, VerificarPagoDto]),
    __metadata("design:returntype", void 0)
], PagosController.prototype, "verify", null);
__decorate([
    Post(':id/pago/no-llego'),
    __param(0, Req()),
    __param(1, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", void 0)
], PagosController.prototype, "noPayment", null);
__decorate([
    Post(':id/reactivar'),
    __param(0, Req()),
    __param(1, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", void 0)
], PagosController.prototype, "reactivate", null);
PagosController = __decorate([
    Controller('pedidos'),
    UseGuards(JwtAuthGuard, RolesGuard),
    Roles(RolUsuario.ADMINISTRADOR),
    __metadata("design:paramtypes", [PagosService])
], PagosController);
export { PagosController };
//# sourceMappingURL=pagos.controller.js.map