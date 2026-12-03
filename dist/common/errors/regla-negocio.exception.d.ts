import { HttpException } from '@nestjs/common';
export declare class ReglaNegocioException extends HttpException {
    constructor(codigo: string, message: string);
}
