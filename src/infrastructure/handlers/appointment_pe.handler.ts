// src/infrastructure/handlers/appointment_pe.handler.ts
import { ProcessAppointmentUseCase } from '../../core/application/ProcessAppointment';
import { MySQLAppointmentRepository } from '../repositories/MySQLAppointmentRepository';
import { EventBridgeService } from '../services/EventBridgeService';

export const handler = async (event: any) => {
    // 1. Extraer los datos del mensaje SQS
    const record = event.Records[0];
    const { insuredId, scheduleId, countryISO } = JSON.parse(record.body);

    // 2. Instanciar los adaptadores (inyección de dependencias)
    const appointmentRepository = new MySQLAppointmentRepository('PE'); // Conexión a la base de datos de Perú
    const eventBusService = new EventBridgeService();
    const processAppointmentUseCase = new ProcessAppointmentUseCase(appointmentRepository, eventBusService);

    // 3. Invocar el caso de uso
    await processAppointmentUseCase.execute({ insuredId, scheduleId, countryISO });

    return {
        statusCode: 200,
        body: JSON.stringify({ message: 'Agendamiento procesado para PE' }),
    };
};