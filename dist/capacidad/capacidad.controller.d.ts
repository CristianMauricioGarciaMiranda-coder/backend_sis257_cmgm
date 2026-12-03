import { CapacidadService } from './capacidad.service.js';
export declare class CapacidadController {
    private readonly capacidad;
    constructor(capacidad: CapacidadService);
    availability(desde: string, hasta: string): Promise<{
        fecha: string;
        disponible: boolean;
    }[]>;
    list(desde: string, hasta: string): Promise<{
        fecha: string;
        puntosLimite: number;
        puntosUsados: number;
        puntosDisponibles: number;
    }[]>;
    update(fecha: string, body: {
        puntosLimite: number;
    }): Promise<import("../database/entities/capacidad-dia.entity.js").CapacidadDiaModelo>;
}
