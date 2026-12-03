var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, } from 'typeorm';
export var RolUsuario;
(function (RolUsuario) {
    RolUsuario["CLIENTE"] = "cliente";
    RolUsuario["EMPLEADO"] = "empleado";
    RolUsuario["ADMINISTRADOR"] = "administrador";
})(RolUsuario || (RolUsuario = {}));
export var EstadoCuenta;
(function (EstadoCuenta) {
    EstadoCuenta["ACTIVA"] = "activa";
    EstadoCuenta["SUSPENDIDA"] = "suspendida";
    EstadoCuenta["BANEADA"] = "baneada";
})(EstadoCuenta || (EstadoCuenta = {}));
let Usuario = class Usuario {
    id;
    celular;
    contrasenaCifrada;
    nombreCompleto;
    rol;
    estadoCuenta;
    suspendidoHasta;
    cancelacionesHoy;
    fechaContador;
    debeCambiarContrasena;
    aceptoTerminosEl;
    creadoEl;
    creadoPor;
};
__decorate([
    PrimaryGeneratedColumn('identity'),
    __metadata("design:type", Number)
], Usuario.prototype, "id", void 0);
__decorate([
    Column('varchar', { length: 8, unique: true }),
    __metadata("design:type", String)
], Usuario.prototype, "celular", void 0);
__decorate([
    Column('varchar', { name: 'contrasena_cifrada', length: 255, select: false }),
    __metadata("design:type", String)
], Usuario.prototype, "contrasenaCifrada", void 0);
__decorate([
    Column('varchar', { name: 'nombre_completo', length: 120, nullable: true }),
    __metadata("design:type", Object)
], Usuario.prototype, "nombreCompleto", void 0);
__decorate([
    Column('enum', { enum: RolUsuario, default: RolUsuario.CLIENTE }),
    __metadata("design:type", String)
], Usuario.prototype, "rol", void 0);
__decorate([
    Column('enum', {
        name: 'estado_cuenta',
        enum: EstadoCuenta,
        default: EstadoCuenta.ACTIVA,
    }),
    __metadata("design:type", String)
], Usuario.prototype, "estadoCuenta", void 0);
__decorate([
    Column('timestamptz', { name: 'suspendido_hasta', nullable: true }),
    __metadata("design:type", Object)
], Usuario.prototype, "suspendidoHasta", void 0);
__decorate([
    Column('integer', { name: 'cancelaciones_hoy', default: 0 }),
    __metadata("design:type", Number)
], Usuario.prototype, "cancelacionesHoy", void 0);
__decorate([
    Column('date', { name: 'fecha_contador', nullable: true }),
    __metadata("design:type", Object)
], Usuario.prototype, "fechaContador", void 0);
__decorate([
    Column('boolean', { name: 'debe_cambiar_contrasena', default: false }),
    __metadata("design:type", Boolean)
], Usuario.prototype, "debeCambiarContrasena", void 0);
__decorate([
    Column('timestamptz', { name: 'acepto_terminos_el', nullable: true }),
    __metadata("design:type", Object)
], Usuario.prototype, "aceptoTerminosEl", void 0);
__decorate([
    CreateDateColumn({ name: 'creado_el', type: 'timestamptz' }),
    __metadata("design:type", Date)
], Usuario.prototype, "creadoEl", void 0);
__decorate([
    ManyToOne(() => Usuario, { nullable: true, onDelete: 'SET NULL' }),
    JoinColumn({ name: 'creado_por_id' }),
    __metadata("design:type", Object)
], Usuario.prototype, "creadoPor", void 0);
Usuario = __decorate([
    Entity('usuarios')
], Usuario);
export { Usuario };
//# sourceMappingURL=usuario.entity.js.map