var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty } from '@nestjs/swagger';
import { Equals, IsBoolean, IsByteLength, IsString, Matches, } from 'class-validator';
export class RegisterDto {
    celular;
    contrasena;
    aceptaTerminos;
}
__decorate([
    ApiProperty({ example: '73463222', description: 'Celular boliviano de 8 dígitos' }),
    IsString(),
    Matches(/^[67]\d{7}$/, {
        message: 'El celular debe tener 8 dígitos y comenzar con 6 o 7',
    }),
    __metadata("design:type", String)
], RegisterDto.prototype, "celular", void 0);
__decorate([
    ApiProperty({ minLength: 8, maxLength: 72 }),
    IsString(),
    IsByteLength(8, 72),
    __metadata("design:type", String)
], RegisterDto.prototype, "contrasena", void 0);
__decorate([
    ApiProperty({ example: true, description: 'Aceptación de los términos' }),
    IsBoolean(),
    Equals(true, { message: 'Debes aceptar los términos para registrarte' }),
    __metadata("design:type", Boolean)
], RegisterDto.prototype, "aceptaTerminos", void 0);
//# sourceMappingURL=register.dto.js.map