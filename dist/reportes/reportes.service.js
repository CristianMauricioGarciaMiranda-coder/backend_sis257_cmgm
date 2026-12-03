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
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { EstadoPedido, PedidoModelo } from '../database/entities/pedido.entity.js';
import { EstadoReembolso, ReembolsoModelo } from '../database/entities/reembolso.entity.js';
let ReportesService = class ReportesService {
    pedidos;
    reembolsos;
    constructor(pedidos, reembolsos) {
        this.pedidos = pedidos;
        this.reembolsos = reembolsos;
    }
    range(desde, hasta) { return [new Date(`${desde ?? '1970-01-01'}T00:00:00`), new Date(`${hasta ?? '2999-12-31'}T23:59:59.999`)]; }
    async sales(desde, hasta) { const [from, to] = this.range(desde, hasta); const paid = await this.pedidos.find({ where: { fechaCompra: Between(from, to), estado: [EstadoPedido.PAGADO, EstadoPedido.ENTREGADO, EstadoPedido.REEMBOLSO_SOLICITADO, EstadoPedido.REEMBOLSADO] } }); const refunds = await this.reembolsos.find({ where: { fechaRealizado: Between(from, to), estado: EstadoReembolso.REALIZADO } }); const totalCobrado = paid.reduce((sum, row) => sum + Number(row.total), 0); const totalReembolsos = refunds.reduce((sum, row) => sum + Number(row.monto), 0); return { totalCobrado: totalCobrado.toFixed(2), totalReembolsos: totalReembolsos.toFixed(2), neto: (totalCobrado - totalReembolsos).toFixed(2) }; }
    detail(desde, hasta, estado, idCliente) { const [from, to] = this.range(desde, hasta); return this.pedidos.find({ where: { fechaCompra: Between(from, to), ...(estado ? { estado: estado } : {}), ...(idCliente ? { cliente: { idUsuario: idCliente } } : {}) }, relations: { cliente: true, detalles: { presentacion: true }, reembolso: true }, order: { fechaCompra: 'DESC' } }); }
};
ReportesService = __decorate([
    Injectable(),
    __param(0, InjectRepository(PedidoModelo)),
    __param(1, InjectRepository(ReembolsoModelo)),
    __metadata("design:paramtypes", [Repository, Repository])
], ReportesService);
export { ReportesService };
//# sourceMappingURL=reportes.service.js.map