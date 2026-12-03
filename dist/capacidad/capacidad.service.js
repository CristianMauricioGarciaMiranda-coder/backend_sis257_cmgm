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
import { In, Repository } from 'typeorm';
import { CapacidadDiaModelo } from '../database/entities/capacidad-dia.entity.js';
import { NEGOCIO_CONFIG } from '../common/config/negocio.config.js';
let CapacidadService = class CapacidadService {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    async getOrCreate(fecha, manager = this.repository.manager) {
        let capacidad = await manager.findOne(CapacidadDiaModelo, { where: { fecha }, lock: { mode: 'pessimistic_write' } });
        if (!capacidad) {
            capacidad = manager.create(CapacidadDiaModelo, { fecha, puntosLimite: NEGOCIO_CONFIG.puntosLimitePorDefecto, puntosUsados: 0 });
            capacidad = await manager.save(CapacidadDiaModelo, capacidad);
        }
        return capacidad;
    }
    dates(desde, hasta) {
        const inicio = new Date(`${desde ?? new Date().toISOString().slice(0, 10)}T00:00:00Z`);
        const fin = new Date(`${hasta ?? desde ?? new Date().toISOString().slice(0, 10)}T00:00:00Z`);
        const dates = [];
        for (const date = new Date(inicio); date <= fin; date.setUTCDate(date.getUTCDate() + 1))
            dates.push(date.toISOString().slice(0, 10));
        return dates;
    }
    async availability(desde, hasta) {
        const dates = this.dates(desde, hasta);
        const rows = await this.repository.findBy({ fecha: In(dates) });
        const byDate = new Map(rows.map((row) => [row.fecha, row]));
        return dates.map((fecha) => ({ fecha, disponible: (byDate.get(fecha)?.puntosUsados ?? 0) < (byDate.get(fecha)?.puntosLimite ?? NEGOCIO_CONFIG.puntosLimitePorDefecto) }));
    }
    async list(desde, hasta) {
        const dates = this.dates(desde, hasta);
        const rows = await this.repository.findBy({ fecha: In(dates) });
        const byDate = new Map(rows.map((row) => [row.fecha, row]));
        return dates.map((fecha) => { const row = byDate.get(fecha); return { fecha, puntosLimite: row?.puntosLimite ?? NEGOCIO_CONFIG.puntosLimitePorDefecto, puntosUsados: row?.puntosUsados ?? 0, puntosDisponibles: (row?.puntosLimite ?? NEGOCIO_CONFIG.puntosLimitePorDefecto) - (row?.puntosUsados ?? 0) }; });
    }
    async update(fecha, puntosLimite) {
        if (!Number.isInteger(puntosLimite) || puntosLimite < 0)
            throw new Error('puntosLimite debe ser un entero mayor o igual a 0');
        const row = await this.getOrCreate(fecha);
        if (puntosLimite < row.puntosUsados)
            throw new Error('El límite no puede ser menor que los puntos usados.');
        row.puntosLimite = puntosLimite;
        return this.repository.save(row);
    }
};
CapacidadService = __decorate([
    Injectable(),
    __param(0, InjectRepository(CapacidadDiaModelo)),
    __metadata("design:paramtypes", [Repository])
], CapacidadService);
export { CapacidadService };
//# sourceMappingURL=capacidad.service.js.map