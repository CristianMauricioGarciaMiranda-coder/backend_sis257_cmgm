import { CreateCategoriaDto } from './dto/create-categoria.dto.js';
import { UpdateCategoriaDto } from './dto/update-categoria.dto.js';
import { CategoriasService } from './categorias.service.js';
export declare class CategoriasController {
    private readonly categoriasService;
    constructor(categoriasService: CategoriasService);
    create(createCategoriaDto: CreateCategoriaDto): Promise<import("./entities/categoria.entity.js").Categoria>;
    findAll(): Promise<import("./entities/categoria.entity.js").Categoria[]>;
    findOne(id: number): Promise<import("./entities/categoria.entity.js").Categoria>;
    update(id: number, updateCategoriaDto: UpdateCategoriaDto): Promise<import("./entities/categoria.entity.js").Categoria>;
    remove(id: number): Promise<import("./entities/categoria.entity.js").Categoria>;
}
