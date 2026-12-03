export declare class DetallePedidoDto {
    idPresentacion: number;
    cantidad: number;
    descripcionPersonalizada?: string;
}
export declare class CreatePedidoDto {
    modalidad: 'domicilio' | 'retiro';
    direccionEntrega?: string;
    fechaEntrega: string;
    horaEntrega: string;
    detalles: DetallePedidoDto[];
}
export declare class CreatePedidoPersonalizadoDto extends CreatePedidoDto {
    idCliente?: number;
    celularCliente?: string;
    idPresentacion: number;
    descripcionPersonalizada: string;
    precio: string;
}
