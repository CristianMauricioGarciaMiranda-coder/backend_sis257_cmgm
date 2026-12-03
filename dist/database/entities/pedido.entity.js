var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { UsuarioModelo } from './usuario.entity.js';
import { CapacidadDiaModelo } from './capacidad-dia.entity.js';
export var TipoPedido;
(function (TipoPedido) {
    TipoPedido["NORMAL"] = "normal";
    TipoPedido["PERSONALIZADO"] = "personalizado";
})(TipoPedido || (TipoPedido = {}));
export var EstadoPedido;
(function (EstadoPedido) {
    EstadoPedido["PENDIENTE_PAGO"] = "pendiente_pago";
    EstadoPedido["PAGADO"] = "pagado";
    EstadoPedido["NO_PAGADO"] = "no_pagado";
    EstadoPedido["CANCELADO"] = "cancelado";
    EstadoPedido["REEMBOLSO_SOLICITADO"] = "reembolso_solicitado";
    EstadoPedido["REEMBOLSADO"] = "reembolsado";
    EstadoPedido["ENTREGADO"] = "entregado";
})(EstadoPedido || (EstadoPedido = {}));
export var ModalidadPedido;
(function (ModalidadPedido) {
    ModalidadPedido["DOMICILIO"] = "domicilio";
    ModalidadPedido["RETIRO"] = "retiro";
})(ModalidadPedido || (ModalidadPedido = {}));
let PedidoModelo = class PedidoModelo {
    idPedido;
    cliente;
    creador;
    tipo;
    fechaCompra;
    capacidadDia;
    horaEntrega;
    modalidad;
    direccionEntrega;
    costoDomicilio;
    total;
    puntosTotal;
    estado;
    limitePago;
    listo;
    fechaCancelacion;
    detalles;
    pago;
    reembolso;
};
__decorate([
    PrimaryGeneratedColumn('identity', { name: 'id_pedido' }),
    __metadata("design:type", Number)
], PedidoModelo.prototype, "idPedido", void 0);
__decorate([
    ManyToOne(() => UsuarioModelo, { nullable: false, onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'id_cliente' }),
    __metadata("design:type", UsuarioModelo)
], PedidoModelo.prototype, "cliente", void 0);
__decorate([
    ManyToOne(() => UsuarioModelo, { nullable: true, onDelete: 'SET NULL' }),
    JoinColumn({ name: 'id_creador' }),
    __metadata("design:type", Object)
], PedidoModelo.prototype, "creador", void 0);
__decorate([
    Column({ type: 'enum', enum: TipoPedido }),
    __metadata("design:type", String)
], PedidoModelo.prototype, "tipo", void 0);
__decorate([
    Column({ name: 'fecha_compra', type: 'timestamp' }),
    __metadata("design:type", Date)
], PedidoModelo.prototype, "fechaCompra", void 0);
__decorate([
    ManyToOne(() => CapacidadDiaModelo, { nullable: false, onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'fecha_entrega', referencedColumnName: 'fecha' }),
    __metadata("design:type", CapacidadDiaModelo)
], PedidoModelo.prototype, "capacidadDia", void 0);
__decorate([
    Column({ name: 'hora_entrega', type: 'time' }),
    __metadata("design:type", String)
], PedidoModelo.prototype, "horaEntrega", void 0);
__decorate([
    Column({ type: 'enum', enum: ModalidadPedido }),
    __metadata("design:type", String)
], PedidoModelo.prototype, "modalidad", void 0);
__decorate([
    Column({ name: 'direccion_entrega', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], PedidoModelo.prototype, "direccionEntrega", void 0);
__decorate([
    Column({ name: 'costo_domicilio', type: 'numeric', precision: 10, scale: 2, default: 0 }),
    __metadata("design:type", String)
], PedidoModelo.prototype, "costoDomicilio", void 0);
__decorate([
    Column({ type: 'numeric', precision: 10, scale: 2 }),
    __metadata("design:type", String)
], PedidoModelo.prototype, "total", void 0);
__decorate([
    Column({ name: 'puntos_total', type: 'integer' }),
    __metadata("design:type", Number)
], PedidoModelo.prototype, "puntosTotal", void 0);
__decorate([
    Column({ type: 'enum', enum: EstadoPedido, default: EstadoPedido.PENDIENTE_PAGO }),
    __metadata("design:type", String)
], PedidoModelo.prototype, "estado", void 0);
__decorate([
    Column({ name: 'limite_pago', type: 'timestamp' }),
    __metadata("design:type", Date)
], PedidoModelo.prototype, "limitePago", void 0);
__decorate([
    Column({ default: false }),
    __metadata("design:type", Boolean)
], PedidoModelo.prototype, "listo", void 0);
__decorate([
    Column({ name: 'fecha_cancelacion', type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], PedidoModelo.prototype, "fechaCancelacion", void 0);
__decorate([
    OneToMany('DetallePedidoModelo', (detalle) => detalle.pedido),
    __metadata("design:type", Array)
], PedidoModelo.prototype, "detalles", void 0);
__decorate([
    OneToOne('PagoModelo', (pago) => pago.pedido),
    __metadata("design:type", Object)
], PedidoModelo.prototype, "pago", void 0);
__decorate([
    OneToOne('ReembolsoModelo', (reembolso) => reembolso.pedido),
    __metadata("design:type", Object)
], PedidoModelo.prototype, "reembolso", void 0);
PedidoModelo = __decorate([
    Entity('pedido')
], PedidoModelo);
export { PedidoModelo };
//# sourceMappingURL=pedido.entity.js.map