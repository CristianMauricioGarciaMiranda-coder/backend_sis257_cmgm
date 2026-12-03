import { Repository } from 'typeorm';
import { PresentacionModelo } from '../database/entities/presentacion.entity.js';
import { ProductoModelo } from '../database/entities/producto.entity.js';
export declare class ProductosService {
    private readonly productos;
    private readonly presentaciones;
    constructor(productos: Repository<ProductoModelo>, presentaciones: Repository<PresentacionModelo>);
    list(categoria?: string): Promise<ProductoModelo[]>;
    findOne(idProducto: number): Promise<ProductoModelo>;
    create(data: Partial<ProductoModelo>, presentaciones?: Partial<PresentacionModelo>[]): Promise<ProductoModelo>;
    update(idProducto: number, data: Partial<ProductoModelo>, presentaciones?: Partial<PresentacionModelo>[]): Promise<ProductoModelo>;
    listPresentaciones(idProducto: number): Promise<PresentacionModelo[]>;
    createPresentacion(idProducto: number, data: Partial<PresentacionModelo>): Promise<PresentacionModelo>;
    updatePresentacion(idPresentacion: number, data: Partial<PresentacionModelo>): Promise<PresentacionModelo>;
}
