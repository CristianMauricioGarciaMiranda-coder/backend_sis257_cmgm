var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, } from 'typeorm';
import { Categoria } from '../../categorias/entities/categoria.entity.js';
let Producto = class Producto {
    id;
    categoria;
    nombre;
    descripcion;
    foto;
    precioBs;
    puntos;
    disponible;
    esPersonalizada;
    orden;
};
__decorate([
    PrimaryGeneratedColumn('identity'),
    __metadata("design:type", Number)
], Producto.prototype, "id", void 0);
__decorate([
    ManyToOne(() => Categoria, { nullable: false, onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'categoria_id' }),
    __metadata("design:type", Categoria)
], Producto.prototype, "categoria", void 0);
__decorate([
    Column('varchar', { length: 120 }),
    __metadata("design:type", String)
], Producto.prototype, "nombre", void 0);
__decorate([
    Column('text', { nullable: true }),
    __metadata("design:type", Object)
], Producto.prototype, "descripcion", void 0);
__decorate([
    Column('varchar', { length: 500, nullable: true }),
    __metadata("design:type", Object)
], Producto.prototype, "foto", void 0);
__decorate([
    Column('numeric', { precision: 10, scale: 2 }),
    __metadata("design:type", String)
], Producto.prototype, "precioBs", void 0);
__decorate([
    Column('integer'),
    __metadata("design:type", Number)
], Producto.prototype, "puntos", void 0);
__decorate([
    Column('boolean', { default: true }),
    __metadata("design:type", Boolean)
], Producto.prototype, "disponible", void 0);
__decorate([
    Column('boolean', { default: false }),
    __metadata("design:type", Boolean)
], Producto.prototype, "esPersonalizada", void 0);
__decorate([
    Column('integer', { default: 0 }),
    __metadata("design:type", Number)
], Producto.prototype, "orden", void 0);
Producto = __decorate([
    Entity('productos')
], Producto);
export { Producto };
//# sourceMappingURL=producto.entity.js.map