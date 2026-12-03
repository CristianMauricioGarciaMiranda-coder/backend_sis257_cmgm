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
import { Body, BadRequestException, Controller, Get, Param, ParseIntPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { PartialType } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsBoolean, IsIn, IsInt, IsNumber, IsOptional, IsString, MaxLength, Min, ValidateNested } from 'class-validator';
import { AuthPublic } from '../auth/decorators/auth-public.decorator.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { RolUsuario } from '../database/entities/usuario.entity.js';
import { ProductosService } from './productos.service.js';
const CATEGORIAS_VALIDAS = ['tortas', 'masitas', 'rollos', 'empanadas', 'pays', 'cupcakes'];
class PresentacionDto {
    idPresentacion;
    nombre;
    descripcion;
    cantidadPersonas;
    precio;
    puntos;
    activa;
}
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    __metadata("design:type", Number)
], PresentacionDto.prototype, "idPresentacion", void 0);
__decorate([
    IsString(),
    MaxLength(50),
    __metadata("design:type", String)
], PresentacionDto.prototype, "nombre", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(255),
    __metadata("design:type", String)
], PresentacionDto.prototype, "descripcion", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], PresentacionDto.prototype, "cantidadPersonas", void 0);
__decorate([
    IsOptional(),
    Transform(({ value }) => value == null || value === '' ? value : Number(value)),
    IsNumber({ maxDecimalPlaces: 2 }),
    Min(0),
    __metadata("design:type", Object)
], PresentacionDto.prototype, "precio", void 0);
__decorate([
    Type(() => Number),
    IsInt(),
    Min(0),
    __metadata("design:type", Number)
], PresentacionDto.prototype, "puntos", void 0);
__decorate([
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], PresentacionDto.prototype, "activa", void 0);
class ProductoDto {
    nombre;
    descripcion;
    categoria;
    imagen;
    pausado;
    esTortaPersonalizada;
    presentaciones;
}
__decorate([
    IsString(),
    MaxLength(100),
    __metadata("design:type", String)
], ProductoDto.prototype, "nombre", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(255),
    __metadata("design:type", String)
], ProductoDto.prototype, "descripcion", void 0);
__decorate([
    Transform(({ value }) => typeof value === 'string' ? value.trim().toLowerCase() : value),
    IsIn(CATEGORIAS_VALIDAS),
    __metadata("design:type", String)
], ProductoDto.prototype, "categoria", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(255),
    __metadata("design:type", String)
], ProductoDto.prototype, "imagen", void 0);
__decorate([
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], ProductoDto.prototype, "pausado", void 0);
__decorate([
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], ProductoDto.prototype, "esTortaPersonalizada", void 0);
__decorate([
    IsOptional(),
    IsArray(),
    ArrayMinSize(1),
    ValidateNested({ each: true }),
    Type(() => PresentacionDto),
    __metadata("design:type", Array)
], ProductoDto.prototype, "presentaciones", void 0);
export class UpdateProductoDto extends PartialType(ProductoDto) {
}
let ProductosController = class ProductosController {
    service;
    constructor(service) {
        this.service = service;
    }
    list(categoria) { return this.service.list(categoria); }
    one(id) { return this.service.findOne(id); }
    presentations(id) { return this.service.listPresentaciones(id); }
    create(body) {
        const { presentaciones, esTortaPersonalizada, ...producto } = body;
        if (esTortaPersonalizada && body.categoria.toLocaleUpperCase() !== 'TORTAS') {
            throw new BadRequestException('Solo una torta puede marcarse como personalizada.');
        }
        if (presentaciones?.some(({ precio }) => precio == null) && !esTortaPersonalizada) {
            throw new BadRequestException('El precio solo puede quedar vacío para una torta personalizada.');
        }
        const presentacionesConPrecio = presentaciones?.map((presentacion) => ({
            nombre: presentacion.nombre,
            descripcion: presentacion.descripcion,
            cantidadPersonas: presentacion.cantidadPersonas,
            precio: esTortaPersonalizada ? null : presentacion.precio?.toFixed(2),
            puntos: presentacion.puntos,
            activa: presentacion.activa,
        }));
        return this.service.create(producto, presentacionesConPrecio);
    }
    update(id, body) {
        const { presentaciones, esTortaPersonalizada, ...datosProducto } = body;
        const categoria = typeof datosProducto.categoria === 'string' ? datosProducto.categoria.trim().toLowerCase() : datosProducto.categoria;
        if (categoria !== undefined && !CATEGORIAS_VALIDAS.includes(categoria)) {
            throw new BadRequestException('Selecciona una categoría válida del catálogo.');
        }
        if (esTortaPersonalizada && categoria !== undefined && categoria !== 'tortas') {
            throw new BadRequestException('Solo una torta puede marcarse como personalizada.');
        }
        if (presentaciones?.some(({ precio }) => precio == null) && !esTortaPersonalizada) {
            throw new BadRequestException('El precio solo puede quedar vacío para una torta personalizada.');
        }
        const presentacionesActualizadas = presentaciones?.map((presentacion) => ({
            idPresentacion: presentacion.idPresentacion,
            nombre: presentacion.nombre,
            descripcion: presentacion.descripcion,
            cantidadPersonas: presentacion.cantidadPersonas,
            precio: esTortaPersonalizada ? null : presentacion.precio?.toFixed(2),
            puntos: presentacion.puntos,
            activa: presentacion.activa,
        }));
        return this.service.update(id, { ...datosProducto, categoria }, presentacionesActualizadas);
    }
    pause(id) { return this.service.update(id, { pausado: true }); }
    activate(id) { return this.service.update(id, { pausado: false }); }
    createPresentation(id, body) { return this.service.createPresentacion(id, Object.assign({}, body, { precio: body.precio == null ? body.precio : body.precio.toFixed(2) })); }
    updatePresentation(id, body) { return this.service.updatePresentacion(id, Object.assign({}, body, { precio: body.precio == null ? body.precio : body.precio.toFixed(2) })); }
};
__decorate([
    Get(),
    AuthPublic(),
    __param(0, Query('categoria')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProductosController.prototype, "list", null);
__decorate([
    Get(':id'),
    AuthPublic(),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ProductosController.prototype, "one", null);
__decorate([
    Get(':id/presentaciones'),
    AuthPublic(),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ProductosController.prototype, "presentations", null);
__decorate([
    Post(),
    UseGuards(JwtAuthGuard, RolesGuard),
    Roles(RolUsuario.ADMINISTRADOR),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ProductoDto]),
    __metadata("design:returntype", void 0)
], ProductosController.prototype, "create", null);
__decorate([
    Patch(':id'),
    UseGuards(JwtAuthGuard, RolesGuard),
    Roles(RolUsuario.ADMINISTRADOR),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateProductoDto]),
    __metadata("design:returntype", void 0)
], ProductosController.prototype, "update", null);
__decorate([
    Patch(':id/pausar'),
    UseGuards(JwtAuthGuard, RolesGuard),
    Roles(RolUsuario.ADMINISTRADOR),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ProductosController.prototype, "pause", null);
__decorate([
    Patch(':id/reactivar'),
    UseGuards(JwtAuthGuard, RolesGuard),
    Roles(RolUsuario.ADMINISTRADOR),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ProductosController.prototype, "activate", null);
__decorate([
    Post(':id/presentaciones'),
    UseGuards(JwtAuthGuard, RolesGuard),
    Roles(RolUsuario.ADMINISTRADOR),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, PresentacionDto]),
    __metadata("design:returntype", void 0)
], ProductosController.prototype, "createPresentation", null);
__decorate([
    Patch('/presentaciones/:id'),
    UseGuards(JwtAuthGuard, RolesGuard),
    Roles(RolUsuario.ADMINISTRADOR),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], ProductosController.prototype, "updatePresentation", null);
ProductosController = __decorate([
    Controller('productos'),
    __metadata("design:paramtypes", [ProductosService])
], ProductosController);
export { ProductosController };
//# sourceMappingURL=productos.controller.js.map