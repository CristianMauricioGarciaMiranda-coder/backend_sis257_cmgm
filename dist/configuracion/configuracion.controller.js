var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Controller, Get } from '@nestjs/common';
import { AuthPublic } from '../auth/decorators/auth-public.decorator.js';
import { NEGOCIO_CONFIG } from '../common/config/negocio.config.js';
let ConfiguracionController = class ConfiguracionController {
    public() {
        const now = new Date();
        return { ...NEGOCIO_CONFIG, compraAbiertaAhora: this.isPurchaseOpen(now), ahoraServidor: now.toISOString() };
    }
    isPurchaseOpen(date) {
        const parts = new Intl.DateTimeFormat('en-US', { timeZone: NEGOCIO_CONFIG.zonaHoraria, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(date);
        const weekday = parts.find((part) => part.type === 'weekday')?.value;
        const hour = parts.find((part) => part.type === 'hour')?.value?.padStart(2, '0');
        const minute = parts.find((part) => part.type === 'minute')?.value?.padStart(2, '0');
        const time = `${hour}:${minute}`;
        return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(weekday ?? '')
            && time >= NEGOCIO_CONFIG.horaCompraInicio
            && time < NEGOCIO_CONFIG.horaCompraFin;
    }
};
__decorate([
    Get('publica'),
    AuthPublic(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ConfiguracionController.prototype, "public", null);
ConfiguracionController = __decorate([
    Controller('configuracion')
], ConfiguracionController);
export { ConfiguracionController };
//# sourceMappingURL=configuracion.controller.js.map