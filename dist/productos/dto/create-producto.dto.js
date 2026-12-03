var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Transform, Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsNumber, IsOptional, IsString, Max, MaxLength, Min, } from 'class-validator';
export class CreateProductoDto {
    categoriaId;
    nombre;
    descripcion;
    foto;
    precioBs;
    puntos;
    disponible;
    esPersonalizada;
    orden;
}
__decorate([
    ApiProperty({ example: 1, minimum: 1 }),
    Type(() => Number),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], CreateProductoDto.prototype, "categoriaId", void 0);
__decorate([
    ApiProperty({ example: 'Torta de chocolate', maxLength: 120 }),
    Transform(({ value }) => (typeof value === 'string' ? value.trim() : value)),
    IsString(),
    MaxLength(120),
    __metadata("design:type", String)
], CreateProductoDto.prototype, "nombre", void 0);
__decorate([
    ApiPropertyOptional({ example: 'Torta para 10 personas.' }),
    Transform(({ value }) => (typeof value === 'string' ? value.trim() : value)),
    IsOptional(),
    IsString(),
    MaxLength(5000),
    __metadata("design:type", Object)
], CreateProductoDto.prototype, "descripcion", void 0);
__decorate([
    ApiPropertyOptional({ example: 'https://example.com/torta.jpg' }),
    Transform(({ value }) => (typeof value === 'string' ? value.trim() : value)),
    IsOptional(),
    IsString(),
    MaxLength(500),
    __metadata("design:type", Object)
], CreateProductoDto.prototype, "foto", void 0);
__decorate([
    ApiProperty({ example: 45.5, minimum: 0.01, maximum: 99999999.99 }),
    Type(() => Number),
    IsNumber({ maxDecimalPlaces: 2 }),
    Min(0.01),
    Max(99999999.99),
    __metadata("design:type", Number)
], CreateProductoDto.prototype, "precioBs", void 0);
__decorate([
    ApiProperty({ example: 100, minimum: 1 }),
    Type(() => Number),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], CreateProductoDto.prototype, "puntos", void 0);
__decorate([
    ApiPropertyOptional({ example: true, default: true }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CreateProductoDto.prototype, "disponible", void 0);
__decorate([
    ApiPropertyOptional({ example: false, default: false }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CreateProductoDto.prototype, "esPersonalizada", void 0);
__decorate([
    ApiPropertyOptional({ example: 1, minimum: 0, default: 0 }),
    Type(() => Number),
    IsOptional(),
    IsInt(),
    Min(0),
    __metadata("design:type", Number)
], CreateProductoDto.prototype, "orden", void 0);
//# sourceMappingURL=create-producto.dto.js.map