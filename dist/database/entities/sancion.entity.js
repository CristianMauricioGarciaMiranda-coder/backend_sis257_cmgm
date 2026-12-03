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
import { UsuarioModelo } from './usuario.entity.js';
export var TipoSancion;
(function (TipoSancion) {
    TipoSancion["SUSPENSION"] = "suspension";
    TipoSancion["BANEO"] = "baneo";
})(TipoSancion || (TipoSancion = {}));
let SancionModelo = class SancionModelo {
    idSancion;
    usuario;
    idPedido;
    administrador;
    tipo;
    motivo;
    fechaInicio;
    fechaFin;
    activa;
};
__decorate([
    PrimaryGeneratedColumn('identity', { name: 'id_sancion' }),
    __metadata("design:type", Number)
], SancionModelo.prototype, "idSancion", void 0);
__decorate([
    ManyToOne(() => UsuarioModelo, { nullable: false, onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'id_usuario' }),
    __metadata("design:type", UsuarioModelo)
], SancionModelo.prototype, "usuario", void 0);
__decorate([
    Column({ name: 'id_pedido', type: 'integer', nullable: true }),
    __metadata("design:type", Object)
], SancionModelo.prototype, "idPedido", void 0);
__decorate([
    ManyToOne(() => UsuarioModelo, { nullable: true, onDelete: 'SET NULL' }),
    JoinColumn({ name: 'id_administrador' }),
    __metadata("design:type", Object)
], SancionModelo.prototype, "administrador", void 0);
__decorate([
    Column({ type: 'enum', enum: TipoSancion }),
    __metadata("design:type", String)
], SancionModelo.prototype, "tipo", void 0);
__decorate([
    Column({ length: 200 }),
    __metadata("design:type", String)
], SancionModelo.prototype, "motivo", void 0);
__decorate([
    Column({ name: 'fecha_inicio', type: 'timestamp' }),
    __metadata("design:type", Date)
], SancionModelo.prototype, "fechaInicio", void 0);
__decorate([
    Column({ name: 'fecha_fin', type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], SancionModelo.prototype, "fechaFin", void 0);
__decorate([
    Column({ default: true }),
    __metadata("design:type", Boolean)
], SancionModelo.prototype, "activa", void 0);
SancionModelo = __decorate([
    Entity('sancion')
], SancionModelo);
export { SancionModelo };
//# sourceMappingURL=sancion.entity.js.map