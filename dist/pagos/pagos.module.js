var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module.js';
import { CapacidadModule } from '../capacidad/capacidad.module.js';
import { PagoModelo } from '../database/entities/pago.entity.js';
import { PedidoModelo } from '../database/entities/pedido.entity.js';
import { SancionModelo } from '../database/entities/sancion.entity.js';
import { UsuarioModelo } from '../database/entities/usuario.entity.js';
import { PagosController } from './pagos.controller.js';
import { PagosService } from './pagos.service.js';
let PagosModule = class PagosModule {
};
PagosModule = __decorate([
    Module({ imports: [AuthModule, CapacidadModule, TypeOrmModule.forFeature([PagoModelo, PedidoModelo, SancionModelo, UsuarioModelo])], controllers: [PagosController], providers: [PagosService] })
], PagosModule);
export { PagosModule };
//# sourceMappingURL=pagos.module.js.map