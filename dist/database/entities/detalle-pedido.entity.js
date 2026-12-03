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
import { PedidoModelo } from './pedido.entity.js';
import { PresentacionModelo } from './presentacion.entity.js';
let DetallePedidoModelo = class DetallePedidoModelo {
    idDetalle;
    pedido;
    presentacion;
    cantidad;
    precioUnitario;
    puntosUnitario;
    subtotal;
    descripcionPersonalizada;
};
__decorate([
    PrimaryGeneratedColumn('identity', { name: 'id_detalle' }),
    __metadata("design:type", Number)
], DetallePedidoModelo.prototype, "idDetalle", void 0);
__decorate([
    ManyToOne(() => PedidoModelo, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'id_pedido' }),
    __metadata("design:type", PedidoModelo)
], DetallePedidoModelo.prototype, "pedido", void 0);
__decorate([
    ManyToOne(() => PresentacionModelo, { nullable: false, onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'id_presentacion' }),
    __metadata("design:type", PresentacionModelo)
], DetallePedidoModelo.prototype, "presentacion", void 0);
__decorate([
    Column({ type: 'integer' }),
    __metadata("design:type", Number)
], DetallePedidoModelo.prototype, "cantidad", void 0);
__decorate([
    Column({ name: 'precio_unitario', type: 'numeric', precision: 10, scale: 2 }),
    __metadata("design:type", String)
], DetallePedidoModelo.prototype, "precioUnitario", void 0);
__decorate([
    Column({ name: 'puntos_unitario', type: 'integer' }),
    __metadata("design:type", Number)
], DetallePedidoModelo.prototype, "puntosUnitario", void 0);
__decorate([
    Column({ type: 'numeric', precision: 10, scale: 2 }),
    __metadata("design:type", String)
], DetallePedidoModelo.prototype, "subtotal", void 0);
__decorate([
    Column({ name: 'descripcion_personalizada', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], DetallePedidoModelo.prototype, "descripcionPersonalizada", void 0);
DetallePedidoModelo = __decorate([
    Entity('detalle_pedido')
], DetallePedidoModelo);
export { DetallePedidoModelo };
//# sourceMappingURL=detalle-pedido.entity.js.map