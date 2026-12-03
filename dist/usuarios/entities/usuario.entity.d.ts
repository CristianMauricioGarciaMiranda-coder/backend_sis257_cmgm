export declare enum RolUsuario {
    CLIENTE = "cliente",
    EMPLEADO = "empleado",
    ADMINISTRADOR = "administrador"
}
export declare enum EstadoCuenta {
    ACTIVA = "activa",
    SUSPENDIDA = "suspendida",
    BANEADA = "baneada"
}
export declare class Usuario {
    id: number;
    celular: string;
    contrasenaCifrada: string;
    nombreCompleto: string | null;
    rol: RolUsuario;
    estadoCuenta: EstadoCuenta;
    suspendidoHasta: Date | null;
    cancelacionesHoy: number;
    fechaContador: string | null;
    debeCambiarContrasena: boolean;
    aceptoTerminosEl: Date | null;
    creadoEl: Date;
    creadoPor: Usuario | null;
}
