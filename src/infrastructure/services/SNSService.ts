// src/infrastructure/services/SNSService.ts
import { SNSClient, PublishCommand } from '@aws-sdk/client-sns';
import { MessageBusPort } from '../../core/ports/MessageBusPort';

const snsClient = new SNSClient({ region: 'us-east-1' });
const TOPIC_ARN = 'arn:aws:sns:us-east-1:123456789012:AppointmentTopic'; // Reemplazar con el ARN real

export class SNSService implements MessageBusPort {
    async publish(message: any, attributes: { [key: string]: string }): Promise<void> {
        const params = {
            TopicArn: TOPIC_ARN,
            Message: JSON.stringify(message),
            MessageAttributes: {
                countryISO: {
                    DataType: 'String',
                    StringValue: attributes.countryISO,
                },
            },
        };

        try {
            await snsClient.send(new PublishCommand(params));
            console.log('Mensaje publicado en SNS');
        } catch (error) {
            console.error('Error al publicar en SNS:', error);
            throw new Error('Fallo al publicar el mensaje.');
        }
    }
}