export class DescripcionPresentacion1796000000000 {
    name = 'DescripcionPresentacion1796000000000';
    async up(queryRunner) {
        await queryRunner.query('ALTER TABLE "presentacion" ADD "descripcion" varchar(255)');
    }
    async down(queryRunner) {
        await queryRunner.query('ALTER TABLE "presentacion" DROP COLUMN "descripcion"');
    }
}
//# sourceMappingURL=1796000000000-descripcion-presentacion.js.map