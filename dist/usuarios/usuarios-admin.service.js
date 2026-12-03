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
import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { hash } from 'bcryptjs';
import { Like, Repository } from 'typeorm';
import { NEGOCIO_CONFIG } from '../common/config/negocio.config.js';
import { PedidoModelo } from '../database/entities/pedido.entity.js';
import { SancionModelo, TipoSancion } from '../database/entities/sancion.entity.js';
import { EstadoUsuario, RolUsuario, UsuarioModelo } from '../database/entities/usuario.entity.js';
let UsuariosAdminService = class UsuariosAdminService {
    usuarios;
    pedidos;
    sanciones;
    constructor(usuarios, pedidos, sanciones) {
        this.usuarios = usuarios;
        this.pedidos = pedidos;
        this.sanciones = sanciones;
    }
    list(buscar, rol) {
        const where = buscar
            ? [
                { celular: Like(`%${buscar}%`), ...(rol ? { rol } : {}) },
                { nombreCompleto: Like(`%${buscar}%`), ...(rol ? { rol } : {}) },
            ]
            : rol ? { rol } : {};
        return this.usuarios.find({
            where,
            select: { idUsuario: true, celular: true, nombreCompleto: true, rol: true, estado: true },
            order: { idUsuario: 'DESC' },
        });
    }
    async one(id) { const user = await this.usuarios.findOneBy({ idUsuario: id }); if (!user)
        throw new NotFoundException('La cuenta ya no existe.'); return user; }
    async orders(id, solicitanteRol = RolUsuario.ADMINISTRADOR) {
        const cliente = await this.usuarios.findOne({
            where: { idUsuario: id },
            select: { idUsuario: true, rol: true },
        });
        if (!cliente)
            throw new NotFoundException('La cuenta ya no existe.');
        if (solicitanteRol === RolUsuario.EMPLEADO && cliente.rol !== RolUsuario.CLIENTE) {
            throw new ForbiddenException('Solo puedes consultar pedidos de clientes.');
        }
        const pedidos = await this.pedidos.find({
            where: { cliente: { idUsuario: id } },
            relations: { capacidadDia: true, detalles: { presentacion: true } },
            order: { fechaCompra: 'DESC' },
        });
        return pedidos.map((pedido) => ({
            idPedido: pedido.idPedido,
            fechaCompra: pedido.fechaCompra,
            fechaEntrega: pedido.capacidadDia.fecha,
            horaEntrega: pedido.horaEntrega,
            modalidad: pedido.modalidad,
            total: pedido.total,
            estado: pedido.estado,
            detalles: pedido.detalles.map((detalle) => ({
                cantidad: detalle.cantidad,
                nombrePresentacion: detalle.presentacion.nombre,
                subtotal: detalle.subtotal,
            })),
        }));
    }
    async create(data) { if (![RolUsuario.EMPLEADO, RolUsuario.ADMINISTRADOR].includes(data.rol))
        throw new ConflictException('Solo se pueden crear cuentas de empleado o administrador.'); if (await this.usuarios.findOneBy({ celular: data.celular }))
        throw new ConflictException({ codigo: 'CELULAR_YA_REGISTRADO', message: 'Este número ya está registrado.' }); return this.usuarios.save(this.usuarios.create({ celular: data.celular, contrasena: await hash(data.contrasena, 12), rol: data.rol, estado: EstadoUsuario.ACTIVO, nombreCompleto: null })); }
    async suspend(id, motivo, admin) { const user = await this.one(id); user.estado = EstadoUsuario.SUSPENDIDO; await this.usuarios.save(user); return this.sanciones.save(this.sanciones.create({ usuario: user, tipo: TipoSancion.SUSPENSION, motivo, fechaInicio: new Date(), fechaFin: new Date(Date.now() + NEGOCIO_CONFIG.suspensionPagoDias * 86400000), administrador: await this.usuarios.findOneByOrFail({ idUsuario: admin }), activa: true })); }
    async ban(id, motivo, admin, idPedido) { const user = await this.one(id); user.estado = EstadoUsuario.BANEADO; await this.usuarios.save(user); return this.sanciones.save(this.sanciones.create({ usuario: user, tipo: TipoSancion.BANEO, motivo, idPedido: idPedido ?? null, fechaInicio: new Date(), fechaFin: null, administrador: await this.usuarios.findOneByOrFail({ idUsuario: admin }), activa: true })); }
    async lift(id) { const user = await this.one(id); user.estado = EstadoUsuario.ACTIVO; await this.usuarios.save(user); await this.sanciones.update({ usuario: { idUsuario: id }, activa: true }, { activa: false }); return user; }
};
UsuariosAdminService = __decorate([
    Injectable(),
    __param(0, InjectRepository(UsuarioModelo)),
    __param(1, InjectRepository(PedidoModelo)),
    __param(2, InjectRepository(SancionModelo)),
    __metadata("design:paramtypes", [Repository, Repository, Repository])
], UsuariosAdminService);
export { UsuariosAdminService };
//# sourceMappingURL=usuarios-admin.service.js.map