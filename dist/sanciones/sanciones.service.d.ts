import { Repository } from 'typeorm';
import { SancionModelo } from '../database/entities/sancion.entity.js';
export declare class SancionesService {
    private readonly sanciones;
    constructor(sanciones: Repository<SancionModelo>);
    list(): Promise<SancionModelo[]>;
}
