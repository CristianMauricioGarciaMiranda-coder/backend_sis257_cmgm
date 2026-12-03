var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';
export var RolUsuario;
(function (RolUsuario) {
    RolUsuario["CLIENTE"] = "cliente";
    RolUsuario["EMPLEADO"] = "empleado";
    RolUsuario["ADMINISTRADOR"] = "administrador";
})(RolUsuario || (RolUsuario = {}));
export var EstadoUsuario;
(function (EstadoUsuario) {
    EstadoUsuario["ACTIVO"] = "activo";
    EstadoUsuario["SUSPENDIDO"] = "suspendido";
    EstadoUsuario["BANEADO"] = "baneado";
})(EstadoUsuario || (EstadoUsuario = {}));
let UsuarioModelo = class UsuarioModelo {
    idUsuario;
    celular;
    nombreCompleto;
    contrasena;
    rol;
    estado;
    fechaRegistro;
};
__decorate([
    PrimaryGeneratedColumn('identity', { name: 'id_usuario' }),
    __metadata("design:type", Number)
], UsuarioModelo.prototype, "idUsuario", void 0);
__decorate([
    Column({ length: 15, unique: true }),
    __metadata("design:type", String)
], UsuarioModelo.prototype, "celular", void 0);
__decorate([
    Column({ type: 'varchar', length: 100, nullable: true, name: 'nombre_completo' }),
    __metadata("design:type", Object)
], UsuarioModelo.prototype, "nombreCompleto", void 0);
__decorate([
    Column({ length: 255 }),
    __metadata("design:type", String)
], UsuarioModelo.prototype, "contrasena", void 0);
__decorate([
    Column({ type: 'enum', enum: RolUsuario, default: RolUsuario.CLIENTE }),
    __metadata("design:type", String)
], UsuarioModelo.prototype, "rol", void 0);
__decorate([
    Column({ type: 'enum', enum: EstadoUsuario, default: EstadoUsuario.ACTIVO }),
    __metadata("design:type", String)
], UsuarioModelo.prototype, "estado", void 0);
__decorate([
    CreateDateColumn({ name: 'fecha_registro', type: 'timestamp' }),
    __metadata("design:type", Date)
], UsuarioModelo.prototype, "fechaRegistro", void 0);
UsuarioModelo = __decorate([
    Entity('usuario')
], UsuarioModelo);
export { UsuarioModelo };
//# sourceMappingURL=usuario.entity.js.map