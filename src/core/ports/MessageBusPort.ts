// src/core/ports/MessageBusPort.ts

/**
 * Puerto para un bus de mensajes o servicio de mensajería.
 * La capa de aplicación usará este puerto para enviar mensajes sin saber
 * si la implementación es SNS, SQS, o cualquier otro servicio.
 */
export interface MessageBusPort {
    /**
     * Publica un mensaje en el bus.
     * @param message El contenido del mensaje a enviar.
     * @param attributes Atributos del mensaje, como filtros.
     */
    publish(message: any, attributes?: { [key: string]: string }): Promise<void>;
}