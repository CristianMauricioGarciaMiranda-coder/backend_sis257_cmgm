import { Repository } from 'typeorm';
import { CapacidadDiaModelo } from '../database/entities/capacidad-dia.entity.js';
export declare class CapacidadService {
    private readonly repository;
    constructor(repository: Repository<CapacidadDiaModelo>);
    getOrCreate(fecha: string, manager?: import("typeorm").EntityManager): Promise<CapacidadDiaModelo>;
    private dates;
    availability(desde?: string, hasta?: string): Promise<{
        fecha: string;
        disponible: boolean;
    }[]>;
    list(desde?: string, hasta?: string): Promise<{
        fecha: string;
        puntosLimite: number;
        puntosUsados: number;
        puntosDisponibles: number;
    }[]>;
    update(fecha: string, puntosLimite: number): Promise<CapacidadDiaModelo>;
}
