// src/infrastructure/handlers/appointment.handler.ts
import { CreateAppointmentUseCase } from '../../core/application/CreateAppointment';
import { DynamoDBAppointmentRepository } from '../repositories/DynamoDBAppointmentRepository';
import { AppointmentRequest } from '../../generated/model/appointmentRequest'; // <-- Importa el modelo generado

export const handler = async (event: any) => {
    // 1. Validar la estructura usando el modelo generado
    const appointmentData: AppointmentRequest = JSON.parse(event.body);

    // 2. Instanciar los adaptadores
    const appointmentRepository = new DynamoDBAppointmentRepository();
    const createAppointmentUseCase = new CreateAppointmentUseCase(appointmentRepository);

    // 3. Invocar el caso de uso
    await createAppointmentUseCase.execute(appointmentData);

    return {
        statusCode: 202,
        body: JSON.stringify({ message: 'El agendamiento está en proceso' }),
    };
};