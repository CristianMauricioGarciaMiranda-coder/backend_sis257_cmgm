var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module.js';
import { PedidoModelo } from '../database/entities/pedido.entity.js';
import { ReembolsoModelo } from '../database/entities/reembolso.entity.js';
import { ReportesController } from './reportes.controller.js';
import { ReportesService } from './reportes.service.js';
let ReportesModule = class ReportesModule {
};
ReportesModule = __decorate([
    Module({ imports: [AuthModule, TypeOrmModule.forFeature([PedidoModelo, ReembolsoModelo])], controllers: [ReportesController], providers: [ReportesService] })
], ReportesModule);
export { ReportesModule };
//# sourceMappingURL=reportes.module.js.map