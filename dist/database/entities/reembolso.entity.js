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
export var EstadoReembolso;
(function (EstadoReembolso) {
    EstadoReembolso["SOLICITADO"] = "solicitado";
    EstadoReembolso["REALIZADO"] = "realizado";
})(EstadoReembolso || (EstadoReembolso = {}));
let ReembolsoModelo = class ReembolsoModelo {
    idReembolso;
    pedido;
    monto;
    estado;
    fechaSolicitud;
    fechaRealizado;
    gestor;
    observacion;
};
__decorate([
    PrimaryGeneratedColumn('identity', { name: 'id_reembolso' }),
    __metadata("design:type", Number)
], ReembolsoModelo.prototype, "idReembolso", void 0);
__decorate([
    OneToOne('PedidoModelo', { nullable: false, onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'id_pedido' }),
    __metadata("design:type", Function)
], ReembolsoModelo.prototype, "pedido", void 0);
__decorate([
    Column({ type: 'numeric', precision: 10, scale: 2 }),
    __metadata("design:type", String)
], ReembolsoModelo.prototype, "monto", void 0);
__decorate([
    Column({ type: 'enum', enum: EstadoReembolso, default: EstadoReembolso.SOLICITADO }),
    __metadata("design:type", String)
], ReembolsoModelo.prototype, "estado", void 0);
__decorate([
    Column({ name: 'fecha_solicitud', type: 'timestamp' }),
    __metadata("design:type", Date)
], ReembolsoModelo.prototype, "fechaSolicitud", void 0);
__decorate([
    Column({ name: 'fecha_realizado', type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], ReembolsoModelo.prototype, "fechaRealizado", void 0);
__decorate([
    ManyToOne(() => UsuarioModelo, { nullable: true, onDelete: 'SET NULL' }),
    JoinColumn({ name: 'id_gestor' }),
    __metadata("design:type", Object)
], ReembolsoModelo.prototype, "gestor", void 0);
__decorate([
    Column({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], ReembolsoModelo.prototype, "observacion", void 0);
ReembolsoModelo = __decorate([
    Entity('reembolso')
], ReembolsoModelo);
export { ReembolsoModelo };
//# sourceMappingURL=reembolso.entity.js.map