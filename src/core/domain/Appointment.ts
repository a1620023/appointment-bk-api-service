// src/core/domain/Appointment.ts

import { AppointmentRequest } from "../../generated/model/appointmentRequest";

export class Appointment {
    private _insuredId: string;
    private _scheduleId: number;
    private _countryISO: string;
    private _status: 'pending' | 'completed';

    constructor(
        insuredId: string,
        scheduleId: number,
        countryISO: AppointmentRequest.CountryISOEnum,
        status: 'pending' | 'completed' = 'pending'
    ) {
        // Aquí puedes incluir validaciones de la entidad si son necesarias
        this.validateInsuredId(insuredId);

        this._insuredId = insuredId;
        this._scheduleId = scheduleId;
        //this._countryISO = countryISO;
        this._status = status;
    }

    // Getters
    get insuredId(): string {
        return this._insuredId;
    }

    get scheduleId(): number {
        return this._scheduleId;
    }

    get countryISO(): string {
        return this._countryISO;
    }

    get status(): 'pending' | 'completed' {
        return this._status;
    }

    // Métodos para cambiar el estado de la entidad
    complete(): void {
        this._status = 'completed';
    }

    // Lógica de validación de la entidad
    private validateInsuredId(insuredId: string): void {
        if (!insuredId || insuredId.length !== 5) {
            throw new Error('El insuredId debe tener 5 dígitos.');
        }
    }

    // Método para convertir la entidad a un objeto plano si es necesario
    toPrimitives(): { insuredId: string; scheduleId: number; countryISO: string; status: string } {
        return {
            insuredId: this._insuredId,
            scheduleId: this._scheduleId,
            countryISO: this._countryISO,
            status: this._status,
        };
    }
}