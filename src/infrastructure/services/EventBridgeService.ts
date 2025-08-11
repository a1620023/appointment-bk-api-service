// src/infrastructure/services/EventBridgeService.ts
import { EventBridgeClient, PutEventsCommand } from '@aws-sdk/client-eventbridge';
import { EventBusPort } from '../../core/ports/EventBusPort';

const eventBridgeClient = new EventBridgeClient({ region: 'us-east-1' });
const EVENT_BUS_NAME = 'AppointmentEventBus'; // Reemplazar con el nombre real

export class EventBridgeService implements EventBusPort {
    async publish(event: {
        source: string;
        detailType: string;
        detail: string;
        resources?: string[];
    }): Promise<void> {
        const params = {
            Entries: [
                {
                    Source: event.source,
                    DetailType: event.detailType,
                    Detail: event.detail,
                    EventBusName: EVENT_BUS_NAME,
                },
            ],
        };

        try {
            await eventBridgeClient.send(new PutEventsCommand(params));
            console.log('Evento publicado en EventBridge');
        } catch (error) {
            console.error('Error al publicar en EventBridge:', error);
            throw new Error('Fallo al publicar el evento.');
        }
    }
}