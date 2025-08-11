// src/core/application/CreateAppointment.ts
import { AppointmentRepository } from '../ports/AppointmentRepository';
import { Appointment } from '../domain/Appointment'; // La entidad del dominio
import { AppointmentRequest } from '../../generated/model/appointmentRequest';

export class CreateAppointmentUseCase {
    constructor(private appointmentRepository: AppointmentRepository) {}

    async execute(data: AppointmentRequest): Promise<void> {
        // Aquí podría ir lógica de negocio adicional antes de guardar
        // Por ejemplo, validaciones más complejas o transformaciones de datos.
        
        // Creamos una nueva entidad de dominio
        const newAppointment = new Appointment(
            data.insuredId,
            data.scheduleId,
            data.countryISO,
            'pending' // Estado inicial de la cita
        );

        // Invocamos el puerto para guardar la cita.
        // El caso de uso no sabe si se guardará en DynamoDB, MySQL, etc.
        await this.appointmentRepository.save(newAppointment);
    }
}