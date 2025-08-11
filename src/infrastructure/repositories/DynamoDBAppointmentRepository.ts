// src/infrastructure/repositories/DynamoDBAppointmentRepository.ts
import { DynamoDBClient, PutItemCommand } from '@aws-sdk/client-dynamodb';
import { AppointmentRepository } from '../../core/ports/AppointmentRepository';
import { Appointment } from '../../core/domain/Appointment';

const dynamoDbClient = new DynamoDBClient({ region: 'us-east-1' });
const TABLE_NAME = 'Appointments';

export class DynamoDBAppointmentRepository implements AppointmentRepository {
    updateStatus(insuredId: string, scheduleId: number, status: 'pending' | 'completed'): Promise<void> {
        throw new Error('Method not implemented.');
    }
    async save(appointment: Appointment): Promise<void> {
        const params = {
            TableName: TABLE_NAME,
            Item: {
                insuredId: { S: appointment.insuredId },
                scheduleId: { N: appointment.scheduleId.toString() },
                countryISO: { S: appointment.countryISO },
                status: { S: appointment.status },
                // Puedes agregar más campos si lo necesitas
            },
        };

        try {
            await dynamoDbClient.send(new PutItemCommand(params));
            console.log(`Cita guardada en DynamoDB para insuredId: ${appointment.insuredId}`);
        } catch (error) {
            console.error('Error al guardar en DynamoDB:', error);
            throw new Error('No se pudo guardar la cita en la base de datos.');
        }
    }

    // Aquí iría la implementación de otros métodos de la interfaz, como getAppointments
    async getAppointments(insuredId: string): Promise<Appointment[]> {
        // Lógica para obtener las citas de DynamoDB
        return [];
    }
}