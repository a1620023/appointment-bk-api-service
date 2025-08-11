// src/core/ports/EventBusPort.ts

/**
 * Puerto para un bus de eventos.
 * La capa de aplicación usará este puerto para publicar eventos sin saber
 * si la implementación es EventBridge, RabbitMQ, o cualquier otro servicio.
 */
export interface EventBusPort {
    /**
     * Publica un evento en el bus.
     * @param event El objeto del evento a publicar.
     */
    publish(event: {
        source: string;
        detailType: string;
        detail: string;
        resources?: string[];
    }): Promise<void>;
}