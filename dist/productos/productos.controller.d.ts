import { ProductosService } from './productos.service.js';
declare class PresentacionDto {
    idPresentacion?: number;
    nombre: string;
    descripcion?: string;
    cantidadPersonas?: number;
    precio?: number | null;
    puntos: number;
    activa?: boolean;
}
declare class ProductoDto {
    nombre: string;
    descripcion?: string;
    categoria: string;
    imagen?: string;
    pausado?: boolean;
    esTortaPersonalizada?: boolean;
    presentaciones?: PresentacionDto[];
}
declare const UpdateProductoDto_base: import("@nestjs/common").Type<Partial<ProductoDto>>;
export declare class UpdateProductoDto extends UpdateProductoDto_base {
}
export declare class ProductosController {
    private readonly service;
    constructor(service: ProductosService);
    list(categoria?: string): Promise<import("../database/entities/producto.entity.js").ProductoModelo[]>;
    one(id: number): Promise<import("../database/entities/producto.entity.js").ProductoModelo>;
    presentations(id: number): Promise<import("../database/entities/presentacion.entity.js").PresentacionModelo[]>;
    create(body: ProductoDto): Promise<import("../database/entities/producto.entity.js").ProductoModelo>;
    update(id: number, body: UpdateProductoDto): Promise<import("../database/entities/producto.entity.js").ProductoModelo>;
    pause(id: number): Promise<import("../database/entities/producto.entity.js").ProductoModelo>;
    activate(id: number): Promise<import("../database/entities/producto.entity.js").ProductoModelo>;
    createPresentation(id: number, body: PresentacionDto): Promise<import("../database/entities/presentacion.entity.js").PresentacionModelo>;
    updatePresentation(id: number, body: Partial<PresentacionDto>): Promise<import("../database/entities/presentacion.entity.js").PresentacionModelo>;
}
export {};
