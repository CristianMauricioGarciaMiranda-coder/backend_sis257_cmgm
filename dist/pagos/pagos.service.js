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
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { NEGOCIO_CONFIG } from '../common/config/negocio.config.js';
import { ReglaNegocioException } from '../common/errors/regla-negocio.exception.js';
import { EstadoPago, PagoModelo } from '../database/entities/pago.entity.js';
import { EstadoPedido, PedidoModelo } from '../database/entities/pedido.entity.js';
import { SancionModelo, TipoSancion } from '../database/entities/sancion.entity.js';
import { EstadoUsuario, UsuarioModelo } from '../database/entities/usuario.entity.js';
import { CapacidadService } from '../capacidad/capacidad.service.js';
let PagosService = class PagosService {
    dataSource;
    pagos;
    capacidad;
    constructor(dataSource, pagos, capacidad) {
        this.dataSource = dataSource;
        this.pagos = pagos;
        this.capacidad = capacidad;
    }
    fail(codigo, message) { throw new ReglaNegocioException(codigo, message); }
    async find(idPedido) { const pedido = await this.dataSource.getRepository(PedidoModelo).findOne({ where: { idPedido }, relations: { cliente: true, capacidadDia: true, pago: true } }); if (!pedido?.pago)
        throw new NotFoundException('El pedido no existe.'); return pedido; }
    async verify(idPedido, idAdmin, data) { return this.dataSource.transaction(async (manager) => { const pedido = await manager.findOne(PedidoModelo, { where: { idPedido }, relations: { pago: true } }); if (!pedido?.pago)
        throw new NotFoundException('El pedido no existe.'); if (pedido.estado !== EstadoPedido.PENDIENTE_PAGO)
        this.fail('ESTADO_INVALIDO', 'Esta acción no está permitida para el estado actual del pedido.'); const payment = pedido.pago; payment.estado = EstadoPago.VERIFICADO; payment.comprobanteRecibido = data.comprobanteRecibido ?? false; payment.fechaComprobante = payment.comprobanteRecibido ? new Date() : null; payment.fechaVerificacion = new Date(); payment.observacion = data.observacion ?? null; payment.verificador = await manager.findOneByOrFail(UsuarioModelo, { idUsuario: idAdmin }); pedido.estado = EstadoPedido.PAGADO; await manager.save(PagoModelo, payment); return manager.save(PedidoModelo, pedido); }); }
    async noPayment(idPedido, idAdmin) { return this.dataSource.transaction(async (manager) => { const pedido = await manager.findOne(PedidoModelo, { where: { idPedido }, relations: { pago: true, cliente: true, capacidadDia: true } }); if (!pedido?.pago)
        throw new NotFoundException('El pedido no existe.'); if (pedido.estado !== EstadoPedido.PENDIENTE_PAGO || new Date() <= pedido.limitePago)
        this.fail('ESTADO_INVALIDO', 'Esta acción solo está permitida cuando pasaron las 8 horas sin pago.'); pedido.pago.estado = EstadoPago.NO_LLEGO; pedido.estado = EstadoPedido.NO_PAGADO; pedido.capacidadDia.puntosUsados -= pedido.puntosTotal; pedido.cliente.estado = EstadoUsuario.SUSPENDIDO; await manager.save([pedido.pago, pedido.capacidadDia, pedido.cliente]); await manager.save(SancionModelo, manager.create(SancionModelo, { usuario: pedido.cliente, idPedido, administrador: await manager.findOneByOrFail(UsuarioModelo, { idUsuario: idAdmin }), tipo: TipoSancion.SUSPENSION, motivo: 'No llegó el pago dentro del plazo de 8 horas.', fechaInicio: new Date(), fechaFin: new Date(Date.now() + NEGOCIO_CONFIG.suspensionPagoDias * 86400000), activa: true })); return pedido; }); }
    async reactivate(idPedido, idAdmin) { return this.dataSource.transaction(async (manager) => { const pedido = await manager.findOne(PedidoModelo, { where: { idPedido }, relations: { pago: true, cliente: true, capacidadDia: true } }); if (!pedido?.pago)
        throw new NotFoundException('El pedido no existe.'); if (pedido.estado !== EstadoPedido.NO_PAGADO)
        this.fail('ESTADO_INVALIDO', 'Esta acción no está permitida para el estado actual del pedido.'); const capacity = await this.capacidad.getOrCreate(pedido.capacidadDia.fecha, manager); if (capacity.puntosUsados + pedido.puntosTotal > capacity.puntosLimite)
        this.fail('FECHA_AGOTADA', 'Nos quedamos sin manos para esta fecha. Vuelve mañana a comprar.'); capacity.puntosUsados += pedido.puntosTotal; pedido.estado = EstadoPedido.PAGADO; pedido.pago.estado = EstadoPago.VERIFICADO; pedido.pago.fechaVerificacion = new Date(); pedido.pago.verificador = await manager.findOneByOrFail(UsuarioModelo, { idUsuario: idAdmin }); pedido.cliente.estado = EstadoUsuario.ACTIVO; await manager.save([capacity, pedido.pago, pedido.cliente]); return manager.save(PedidoModelo, pedido); }); }
};
PagosService = __decorate([
    Injectable(),
    __param(0, InjectDataSource()),
    __param(1, InjectRepository(PagoModelo)),
    __metadata("design:paramtypes", [DataSource, Repository, CapacidadService])
], PagosService);
export { PagosService };
//# sourceMappingURL=pagos.service.js.map