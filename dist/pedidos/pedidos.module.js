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
import { DetallePedidoModelo } from '../database/entities/detalle-pedido.entity.js';
import { PagoModelo } from '../database/entities/pago.entity.js';
import { PedidoModelo } from '../database/entities/pedido.entity.js';
import { PresentacionModelo } from '../database/entities/presentacion.entity.js';
import { UsuarioModelo } from '../database/entities/usuario.entity.js';
import { PedidosController } from './pedidos.controller.js';
import { PedidosService } from './pedidos.service.js';
import { ReembolsosModule } from '../reembolsos/reembolsos.module.js';
let PedidosModule = class PedidosModule {
};
PedidosModule = __decorate([
    Module({
        imports: [AuthModule, CapacidadModule, ReembolsosModule, TypeOrmModule.forFeature([PedidoModelo, DetallePedidoModelo, PagoModelo, PresentacionModelo, UsuarioModelo])],
        controllers: [PedidosController],
        providers: [PedidosService],
        exports: [PedidosService],
    })
], PedidosModule);
export { PedidosModule };
//# sourceMappingURL=pedidos.module.js.map