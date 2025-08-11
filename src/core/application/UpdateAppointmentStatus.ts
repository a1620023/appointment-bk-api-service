// src/core/application/UpdateAppointmentStatus.ts
import { AppointmentRepository } from '../ports/AppointmentRepository';

export class UpdateAppointmentStatusUseCase {
    constructor(private appointmentRepository: AppointmentRepository) {}

    async execute(data: { insuredId: string; scheduleId: number }): Promise<void> {
        // Llama al repositorio para actualizar el estado de la cita en DynamoDB.
        await this.appointmentRepository.updateStatus(data.insuredId, data.scheduleId, 'completed');
    }
}