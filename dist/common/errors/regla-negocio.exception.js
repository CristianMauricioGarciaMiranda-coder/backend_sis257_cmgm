import { HttpException, HttpStatus } from '@nestjs/common';
export class ReglaNegocioException extends HttpException {
    constructor(codigo, message) {
        super({ statusCode: HttpStatus.UNPROCESSABLE_ENTITY, codigo, message }, HttpStatus.UNPROCESSABLE_ENTITY);
    }
}
//# sourceMappingURL=regla-negocio.exception.js.map