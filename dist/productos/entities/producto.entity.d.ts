import { Categoria } from '../../categorias/entities/categoria.entity.js';
export declare class Producto {
    id: number;
    categoria: Categoria;
    nombre: string;
    descripcion: string | null;
    foto: string | null;
    precioBs: string;
    puntos: number;
    disponible: boolean;
    esPersonalizada: boolean;
    orden: number;
}
