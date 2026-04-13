import { Injectable } from '@angular/core';
import { Appointment } from '../models/appointment';

@Injectable({
  providedIn: 'root'
})
export class ScheduleService {
  private availableTimes: string[] = [
    '08:00',
    '09:00',
    '10:00',
    '14:00',
    '15:00',
    '16:00'
  ];

  private appointments: Appointment[] = [
    {
      id: 1,
      data: '20/04/2026',
      horario: '09:00',
      status: 'Confirmada'
    },
    {
      id: 2,
      data: '22/04/2026',
      horario: '14:00',
      status: 'Agendada'
    }
  ];

  getAvailableTimes(): string[] {
    return [...this.availableTimes];
  }

  getAppointments(): Appointment[] {
    return this.appointments;
  }

  createAppointment(horario: string): void {
    const newAppointment: Appointment = {
      id: this.appointments.length + 1,
      data: '25/04/2026',
      horario,
      status: 'Agendada'
    };

    this.appointments.push(newAppointment);
  }

  confirmAppointment(index: number): void {
    if (this.appointments[index]) {
      this.appointments[index].status = 'Confirmada';
    }
  }

  cancelAppointment(index: number): void {
    if (this.appointments[index]) {
      this.appointments[index].status = 'Cancelada';
    }
  }
}