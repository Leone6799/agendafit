import { Injectable } from '@angular/core';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private users: User[] = [
    {
      id: 1,
      nome: 'Leo',
      email: 'teste@teste.com',
      telefone: '71999999999',
      senha: '123456',
      tipo: 'paciente'
    }
  ];

  private loggedUser: User | null = null;

  register(user: User): { success: boolean; message: string } {
    const userExists = this.users.some(
      existingUser => existingUser.email.toLowerCase() === user.email.toLowerCase()
    );

    if (userExists) {
      return {
        success: false,
        message: 'Já existe um usuário com esse e-mail.'
      };
    }

    this.users.push(user);

    return {
      success: true,
      message: 'Cadastro realizado com sucesso.'
    };
  }

  login(email: string, senha: string): boolean {
    const foundUser = this.users.find(
      user => user.email === email && user.senha === senha
    );

    if (!foundUser) {
      return false;
    }

    this.loggedUser = foundUser;
    return true;
  }

  getLoggedUser(): User | null {
    return this.loggedUser;
  }

  isLoggedIn(): boolean {
    return this.loggedUser !== null;
  }

  logout(): void {
    this.loggedUser = null;
  }
}