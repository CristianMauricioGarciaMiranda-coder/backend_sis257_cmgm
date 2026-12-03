var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { UsuarioModelo } from './usuario.entity.js';
export var EstadoPago;
(function (EstadoPago) {
    EstadoPago["PENDIENTE"] = "pendiente";
    EstadoPago["VERIFICADO"] = "verificado";
    EstadoPago["NO_LLEGO"] = "no_llego";
})(EstadoPago || (EstadoPago = {}));
let PagoModelo = class PagoModelo {
    idPago;
    pedido;
    monto;
    comprobanteRecibido;
    fechaComprobante;
    estado;
    fechaVerificacion;
    verificador;
    observacion;
};
__decorate([
    PrimaryGeneratedColumn('identity', { name: 'id_pago' }),
    __metadata("design:type", Number)
], PagoModelo.prototype, "idPago", void 0);
__decorate([
    OneToOne('PedidoModelo', { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'id_pedido' }),
    __metadata("design:type", Function)
], PagoModelo.prototype, "pedido", void 0);
__decorate([
    Column({ type: 'numeric', precision: 10, scale: 2 }),
    __metadata("design:type", String)
], PagoModelo.prototype, "monto", void 0);
__decorate([
    Column({ name: 'comprobante_recibido', default: false }),
    __metadata("design:type", Boolean)
], PagoModelo.prototype, "comprobanteRecibido", void 0);
__decorate([
    Column({ name: 'fecha_comprobante', type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], PagoModelo.prototype, "fechaComprobante", void 0);
__decorate([
    Column({ type: 'enum', enum: EstadoPago, default: EstadoPago.PENDIENTE }),
    __metadata("design:type", String)
], PagoModelo.prototype, "estado", void 0);
__decorate([
    Column({ name: 'fecha_verificacion', type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], PagoModelo.prototype, "fechaVerificacion", void 0);
__decorate([
    ManyToOne(() => UsuarioModelo, { nullable: true, onDelete: 'SET NULL' }),
    JoinColumn({ name: 'id_verificador' }),
    __metadata("design:type", Object)
], PagoModelo.prototype, "verificador", void 0);
__decorate([
    Column({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], PagoModelo.prototype, "observacion", void 0);
PagoModelo = __decorate([
    Entity('pago')
], PagoModelo);
export { PagoModelo };
//# sourceMappingURL=pago.entity.js.map