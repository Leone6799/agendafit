import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  email = '';
  senha = '';
  message = '';
  messageType: 'success' | 'danger' = 'danger';

  private authService = inject(AuthService);
  private router = inject(Router);

  entrar(): void {
    if (!this.email.trim() || !this.senha.trim()) {
      this.message = 'Preencha e-mail e senha.';
      this.messageType = 'danger';
      return;
    }

    const success = this.authService.login(this.email, this.senha);

    if (success) {
      this.message = 'Login realizado com sucesso.';
      this.messageType = 'success';

      setTimeout(() => {
        this.router.navigate(['/agenda']);
      }, 500);
      return;
    }

    this.message = 'E-mail ou senha inválidos.';
    this.messageType = 'danger';
  }
}