// src/core/ports/AppointmentRepository.ts
import { Appointment } from '../domain/Appointment';

export interface AppointmentRepository {
    save(appointment: Appointment): Promise<void>;
    getAppointments(insuredId: string): Promise<Appointment[]>;
    updateStatus(insuredId: string, scheduleId: number, status: 'pending' | 'completed'): Promise<void>;
}