export declare class CreateProductoDto {
    categoriaId: number;
    nombre: string;
    descripcion?: string | null;
    foto?: string | null;
    precioBs: number;
    puntos: number;
    disponible?: boolean;
    esPersonalizada?: boolean;
    orden?: number;
}
