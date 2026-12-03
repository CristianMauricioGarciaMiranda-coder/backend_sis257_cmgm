var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
let Categoria = class Categoria {
    id;
    nombre;
    orden;
    activa;
};
__decorate([
    PrimaryGeneratedColumn('identity'),
    __metadata("design:type", Number)
], Categoria.prototype, "id", void 0);
__decorate([
    Column('varchar', { length: 80, unique: true }),
    __metadata("design:type", String)
], Categoria.prototype, "nombre", void 0);
__decorate([
    Column('integer', { default: 0 }),
    __metadata("design:type", Number)
], Categoria.prototype, "orden", void 0);
__decorate([
    Column('boolean', { default: true }),
    __metadata("design:type", Boolean)
], Categoria.prototype, "activa", void 0);
Categoria = __decorate([
    Entity('categorias')
], Categoria);
export { Categoria };
//# sourceMappingURL=categoria.entity.js.map