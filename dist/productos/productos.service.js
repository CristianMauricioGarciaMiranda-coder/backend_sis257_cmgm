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
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { PresentacionModelo } from '../database/entities/presentacion.entity.js';
import { ProductoModelo } from '../database/entities/producto.entity.js';
let ProductosService = class ProductosService {
    productos;
    presentaciones;
    constructor(productos, presentaciones) {
        this.productos = productos;
        this.presentaciones = presentaciones;
    }
    list(categoria) { return this.productos.find({ where: categoria ? { categoria: ILike(categoria.trim()) } : {}, relations: {} }); }
    async findOne(idProducto) { const producto = await this.productos.findOneBy({ idProducto }); if (!producto)
        throw new NotFoundException('El producto no existe.'); return producto; }
    create(data, presentaciones) {
        if (!presentaciones)
            return this.productos.save(this.productos.create(data));
        return this.productos.manager.transaction(async (manager) => {
            const productos = manager.getRepository(ProductoModelo);
            const presentacionesRepository = manager.getRepository(PresentacionModelo);
            const producto = await productos.save(productos.create(data));
            const entidades = presentaciones.map((presentacion) => presentacionesRepository.create({ ...presentacion, producto }));
            await presentacionesRepository.save(entidades);
            return producto;
        });
    }
    async update(idProducto, data, presentaciones) {
        if (!presentaciones) {
            const producto = await this.findOne(idProducto);
            Object.assign(producto, data);
            return this.productos.save(producto);
        }
        return this.productos.manager.transaction(async (manager) => {
            const productos = manager.getRepository(ProductoModelo);
            const presentacionesRepository = manager.getRepository(PresentacionModelo);
            const producto = await productos.findOneBy({ idProducto });
            if (!producto)
                throw new NotFoundException('El producto no existe.');
            Object.assign(producto, data);
            await productos.save(producto);
            const actuales = await presentacionesRepository.find({ where: { producto: { idProducto } } });
            const porId = new Map(actuales.map((presentacion) => [presentacion.idPresentacion, presentacion]));
            const idsActualizados = new Set();
            const entidades = presentaciones.map(({ idPresentacion, ...datos }) => {
                if (idPresentacion === undefined) {
                    return presentacionesRepository.create({ ...datos, producto });
                }
                const presentacion = porId.get(idPresentacion);
                if (!presentacion || idsActualizados.has(idPresentacion)) {
                    throw new NotFoundException('Una de las presentaciones no pertenece a este producto.');
                }
                idsActualizados.add(idPresentacion);
                Object.assign(presentacion, datos);
                return presentacion;
            });
            await presentacionesRepository.save(entidades);
            return producto;
        });
    }
    async listPresentaciones(idProducto) { await this.findOne(idProducto); return this.presentaciones.find({ where: { producto: { idProducto } }, relations: { producto: true } }); }
    async createPresentacion(idProducto, data) { const producto = await this.findOne(idProducto); return this.presentaciones.save(this.presentaciones.create({ ...data, producto })); }
    async updatePresentacion(idPresentacion, data) { const item = await this.presentaciones.findOneBy({ idPresentacion }); if (!item)
        throw new NotFoundException('La presentación no existe.'); Object.assign(item, data); return this.presentaciones.save(item); }
};
ProductosService = __decorate([
    Injectable(),
    __param(0, InjectRepository(ProductoModelo)),
    __param(1, InjectRepository(PresentacionModelo)),
    __metadata("design:paramtypes", [Repository, Repository])
], ProductosService);
export { ProductosService };
//# sourceMappingURL=productos.service.js.map