var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Type } from 'class-transformer';
import { IsArray, IsDateString, IsIn, IsInt, IsOptional, IsString, Matches, Min, ValidateNested } from 'class-validator';
export class DetallePedidoDto {
    idPresentacion;
    cantidad;
    descripcionPersonalizada;
}
__decorate([
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], DetallePedidoDto.prototype, "idPresentacion", void 0);
__decorate([
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], DetallePedidoDto.prototype, "cantidad", void 0);
__decorate([
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], DetallePedidoDto.prototype, "descripcionPersonalizada", void 0);
export class CreatePedidoDto {
    modalidad;
    direccionEntrega;
    fechaEntrega;
    horaEntrega;
    detalles;
}
__decorate([
    IsIn(['domicilio', 'retiro']),
    __metadata("design:type", String)
], CreatePedidoDto.prototype, "modalidad", void 0);
__decorate([
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreatePedidoDto.prototype, "direccionEntrega", void 0);
__decorate([
    IsDateString(),
    __metadata("design:type", String)
], CreatePedidoDto.prototype, "fechaEntrega", void 0);
__decorate([
    Matches(/^([01]\d|2[0-3]):[0-5]\d$/),
    __metadata("design:type", String)
], CreatePedidoDto.prototype, "horaEntrega", void 0);
__decorate([
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => DetallePedidoDto),
    __metadata("design:type", Array)
], CreatePedidoDto.prototype, "detalles", void 0);
export class CreatePedidoPersonalizadoDto extends CreatePedidoDto {
    idCliente;
    celularCliente;
    idPresentacion;
    descripcionPersonalizada;
    precio;
}
__decorate([
    IsOptional(),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], CreatePedidoPersonalizadoDto.prototype, "idCliente", void 0);
__decorate([
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreatePedidoPersonalizadoDto.prototype, "celularCliente", void 0);
__decorate([
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], CreatePedidoPersonalizadoDto.prototype, "idPresentacion", void 0);
__decorate([
    IsString(),
    __metadata("design:type", String)
], CreatePedidoPersonalizadoDto.prototype, "descripcionPersonalizada", void 0);
__decorate([
    IsString(),
    __metadata("design:type", String)
], CreatePedidoPersonalizadoDto.prototype, "precio", void 0);
//# sourceMappingURL=create-pedido.dto.js.map