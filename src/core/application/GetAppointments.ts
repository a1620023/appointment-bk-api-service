// src/core/application/GetAppointments.ts
import { AppointmentRepository } from '../ports/AppointmentRepository';
import { Appointment } from '../domain/Appointment';

export class GetAppointmentsUseCase {
    constructor(private appointmentRepository: AppointmentRepository) {}

    async execute(insuredId: string): Promise<Appointment[]> {
        // Llama al repositorio para obtener la lista de citas por insuredId.
        const appointments = await this.appointmentRepository.getAppointments(insuredId);

        return appointments;
    }
}