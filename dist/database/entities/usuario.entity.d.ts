export declare enum RolUsuario {
    CLIENTE = "cliente",
    EMPLEADO = "empleado",
    ADMINISTRADOR = "administrador"
}
export declare enum EstadoUsuario {
    ACTIVO = "activo",
    SUSPENDIDO = "suspendido",
    BANEADO = "baneado"
}
export declare class UsuarioModelo {
    idUsuario: number;
    celular: string;
    nombreCompleto: string | null;
    contrasena: string;
    rol: RolUsuario;
    estado: EstadoUsuario;
    fechaRegistro: Date;
}
