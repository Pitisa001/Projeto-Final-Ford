import { Injectable, inject, signal } from '@angular/core';
import { AlertService } from './alert';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private alertService = inject(AlertService); 

  private logadoSignal = signal<boolean>(localStorage.getItem('usuario_logado') === 'true');
  private usuarioSignal = signal<string>(localStorage.getItem('usuario_nome') || '');

  estaLogado() {
    return this.logadoSignal();
  }

  nomeUsuario() {
    return this.usuarioSignal();
  }

  fazerLogin(email: string, senha: string): boolean {
    if (email === 'admin' && senha === '123') { 
      this.logadoSignal.set(true);
      this.usuarioSignal.set('Mestre Enxadrista');

      localStorage.setItem('usuario_logado', 'true');
      localStorage.setItem('usuario_nome', 'Mestre Enxadrista');
      return true;
    }

    this.alertService.show(
      'Jogada Inválida! ❌',
      'Usuário ou senha incorretos. Verifique suas credenciais de mestre e tente novamente.',
      '🚫',
      'Tentar de novo'
    );

    return false;
  }

  sairDoJogo() {
    this.logadoSignal.set(false);
    this.usuarioSignal.set('');
    localStorage.clear();

    this.alertService.show(
      'Partida Encerrada! 🏁',
      'Você saiu do tabuleiro com segurança. Até a próxima rodada!',
      '👋',
      'OK'
    );
  }
}