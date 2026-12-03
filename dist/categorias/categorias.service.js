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
import { ConflictException, Injectable, NotFoundException, } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { Categoria } from './entities/categoria.entity.js';
let CategoriasService = class CategoriasService {
    categoriasRepository;
    constructor(categoriasRepository) {
        this.categoriasRepository = categoriasRepository;
    }
    async create(createCategoriaDto) {
        const nombre = createCategoriaDto.nombre.trim();
        await this.assertNameAvailable(nombre);
        const categoria = this.categoriasRepository.create({ nombre });
        if (createCategoriaDto.orden !== undefined) {
            categoria.orden = createCategoriaDto.orden;
        }
        if (createCategoriaDto.activa !== undefined) {
            categoria.activa = createCategoriaDto.activa;
        }
        return this.save(categoria);
    }
    findAll() {
        return this.categoriasRepository.find({
            order: { orden: 'ASC', nombre: 'ASC' },
        });
    }
    async findOne(id) {
        const categoria = await this.categoriasRepository.findOneBy({ id });
        if (!categoria) {
            throw new NotFoundException(`No existe la categoría ${id}`);
        }
        return categoria;
    }
    async update(id, updateCategoriaDto) {
        const categoria = await this.findOne(id);
        if (updateCategoriaDto.nombre !== undefined) {
            const nombre = updateCategoriaDto.nombre.trim();
            await this.assertNameAvailable(nombre, id);
            categoria.nombre = nombre;
        }
        if (updateCategoriaDto.orden !== undefined) {
            categoria.orden = updateCategoriaDto.orden;
        }
        if (updateCategoriaDto.activa !== undefined) {
            categoria.activa = updateCategoriaDto.activa;
        }
        return this.save(categoria);
    }
    async remove(id) {
        const categoria = await this.findOne(id);
        categoria.activa = false;
        return this.save(categoria);
    }
    async assertNameAvailable(nombre, excludedId) {
        const existing = await this.categoriasRepository.findOneBy({ nombre });
        if (existing && existing.id !== excludedId) {
            throw new ConflictException('Ya existe una categoría con ese nombre');
        }
    }
    async save(categoria) {
        try {
            return await this.categoriasRepository.save(categoria);
        }
        catch (error) {
            if (error instanceof QueryFailedError &&
                error.driverError?.code === '23505') {
                throw new ConflictException('Ya existe una categoría con ese nombre');
            }
            throw error;
        }
    }
};
CategoriasService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Categoria)),
    __metadata("design:paramtypes", [Repository])
], CategoriasService);
export { CategoriasService };
//# sourceMappingURL=categorias.service.js.map