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
import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { RolUsuario } from '../database/entities/usuario.entity.js';
import { ReportesService } from './reportes.service.js';
let ReportesController = class ReportesController {
    reportes;
    constructor(reportes) {
        this.reportes = reportes;
    }
    sales(desde, hasta) { return this.reportes.sales(desde, hasta); }
    detail(desde, hasta, estado, idCliente) { return this.reportes.detail(desde, hasta, estado, idCliente ? Number(idCliente) : undefined); }
};
__decorate([
    Get('ventas'),
    __param(0, Query('desde')),
    __param(1, Query('hasta')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], ReportesController.prototype, "sales", null);
__decorate([
    Get('ventas/detalle'),
    __param(0, Query('desde')),
    __param(1, Query('hasta')),
    __param(2, Query('estado')),
    __param(3, Query('idCliente')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", void 0)
], ReportesController.prototype, "detail", null);
ReportesController = __decorate([
    Controller('reportes'),
    UseGuards(JwtAuthGuard, RolesGuard),
    Roles(RolUsuario.ADMINISTRADOR),
    __metadata("design:paramtypes", [ReportesService])
], ReportesController);
export { ReportesController };
//# sourceMappingURL=reportes.controller.js.map