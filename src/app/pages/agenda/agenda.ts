import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ScheduleService } from '../../services/schedule.service';
import { Appointment } from '../../models/appointment';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-agenda',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './agenda.html',
  styleUrl: './agenda.css'
})
export class AgendaComponent implements OnInit {
  horariosDisponiveis: string[] = [];
  consultas: Appointment[] = [];
  message = '';
  messageType: 'success' | 'danger' = 'success';

  private scheduleService = inject(ScheduleService);

  ngOnInit(): void {
    this.horariosDisponiveis = this.scheduleService.getAvailableTimes();
    this.consultas = this.scheduleService.getAppointments();
  }

  agendar(horario: string): void {
    this.scheduleService.createAppointment(horario);
    this.message = `Consulta agendada para ${horario}.`;
    this.messageType = 'success';
  }

  confirmar(index: number): void {
    this.scheduleService.confirmAppointment(index);
    this.message = 'Consulta confirmada com sucesso.';
    this.messageType = 'success';
  }

  cancelar(index: number): void {
    this.scheduleService.cancelAppointment(index);
    this.message = 'Consulta cancelada.';
    this.messageType = 'danger';
  }

  fecharMensagem(): void {
    this.message = '';
  }

  abrirWhatsapp(): void {
    window.open('https://wa.me/5500000000000', '_blank');
  }

  private authService = inject(AuthService);

isLogged(): boolean {
  return this.authService.isLoggedIn();
}

logout(): void {
  this.authService.logout();
  window.location.href = '/';
}
}

