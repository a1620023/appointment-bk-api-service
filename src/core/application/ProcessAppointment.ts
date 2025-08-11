// src/core/application/ProcessAppointment.ts
import { AppointmentRepository } from '../ports/AppointmentRepository';
import { EventBusPort } from '../ports/EventBusPort';
import { Appointment } from '../domain/Appointment';
import { AppointmentRequest } from "../../generated/model/appointmentRequest";


export class ProcessAppointmentUseCase {
    constructor(
        private appointmentRepository: AppointmentRepository,
        private eventBus: EventBusPort
    ) {}

    async execute(data: { insuredId: string; scheduleId: number; countryISO: AppointmentRequest.CountryISOEnum }): Promise<void> {
        // En este reto, la lógica de agendamiento es la misma para ambos países.
        // Se crea la entidad de la cita con el estado inicial.
        const appointment = new Appointment(
            data.insuredId,
            data.scheduleId,
            data.countryISO,
            'pending' // Estado inicial para la base de datos de país
        );

        // Se guarda la cita en la base de datos del país (MySQL).
        await this.appointmentRepository.save(appointment);

        // Se publica un evento de confirmación en el EventBridge.
        await this.eventBus.publish({
            source: 'appointment-service',
            detailType: 'appointment-completed',
            detail: JSON.stringify({
                insuredId: appointment.insuredId,
                scheduleId: appointment.scheduleId,
            }),
        });
    }
}