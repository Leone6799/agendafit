import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css'
})
export class CadastroComponent {
  nome = '';
  email = '';
  telefone = '';
  senha = '';
  confirmarSenha = '';
  message = '';
  messageType: 'success' | 'danger' = 'danger';

  private authService = inject(AuthService);
  private router = inject(Router);

  cadastrar(): void {
    if (
      !this.nome.trim() ||
      !this.email.trim() ||
      !this.telefone.trim() ||
      !this.senha.trim() ||
      !this.confirmarSenha.trim()
    ) {
      this.message = 'Preencha todos os campos.';
      this.messageType = 'danger';
      return;
    }

    if (this.senha !== this.confirmarSenha) {
      this.message = 'As senhas não coincidem.';
      this.messageType = 'danger';
      return;
    }

    const newUser: User = {
      id: Date.now(),
      nome: this.nome,
      email: this.email,
      telefone: this.telefone,
      senha: this.senha,
      tipo: 'paciente'
    };

    const result = this.authService.register(newUser);

    this.message = result.message;
    this.messageType = result.success ? 'success' : 'danger';

    if (result.success) {
      setTimeout(() => {
        this.router.navigate(['/']);
      }, 700);
    }
  }
}