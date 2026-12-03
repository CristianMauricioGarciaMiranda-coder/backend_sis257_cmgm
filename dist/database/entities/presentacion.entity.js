var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { ProductoModelo } from './producto.entity.js';
let PresentacionModelo = class PresentacionModelo {
    idPresentacion;
    producto;
    nombre;
    descripcion;
    cantidadPersonas;
    precio;
    puntos;
    activa;
};
__decorate([
    PrimaryGeneratedColumn('identity', { name: 'id_presentacion' }),
    __metadata("design:type", Number)
], PresentacionModelo.prototype, "idPresentacion", void 0);
__decorate([
    ManyToOne(() => ProductoModelo, { nullable: false, onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'id_producto' }),
    __metadata("design:type", ProductoModelo)
], PresentacionModelo.prototype, "producto", void 0);
__decorate([
    Column({ length: 50 }),
    __metadata("design:type", String)
], PresentacionModelo.prototype, "nombre", void 0);
__decorate([
    Column({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], PresentacionModelo.prototype, "descripcion", void 0);
__decorate([
    Column({ name: 'cantidad_personas', type: 'integer', nullable: true }),
    __metadata("design:type", Object)
], PresentacionModelo.prototype, "cantidadPersonas", void 0);
__decorate([
    Column({ type: 'numeric', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Object)
], PresentacionModelo.prototype, "precio", void 0);
__decorate([
    Column({ type: 'integer' }),
    __metadata("design:type", Number)
], PresentacionModelo.prototype, "puntos", void 0);
__decorate([
    Column({ default: true }),
    __metadata("design:type", Boolean)
], PresentacionModelo.prototype, "activa", void 0);
PresentacionModelo = __decorate([
    Entity('presentacion')
], PresentacionModelo);
export { PresentacionModelo };
//# sourceMappingURL=presentacion.entity.js.map