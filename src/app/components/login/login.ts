import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { AlertService } from '../../services/alert';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  authService = inject(AuthService);
  router = inject(Router);
  alertService = inject(AlertService);

  email = '';
  senha = '';

  aceitouLGPD = false;

  mostrarErro = signal(false);
  erroLGPD = signal(false);

  tentarAcesso() {
    if (!this.aceitouLGPD) {
      this.erroLGPD.set(true);
      return;
    }


    this.erroLGPD.set(false);

    const sucesso = this.authService.fazerLogin(this.email, this.senha);

    if (sucesso) {
      this.mostrarErro.set(false);


      this.alertService.show(
        'Bem-vindo à mesa, Mestre! ♟️',
        'Sua estratégia foi validada. Toque para iniciar a sua jogada.',
        '👑',
        'Iniciar'
      );

      this.router.navigate(['/menu'], { fragment: 'hamburgueres' });
    } else {
      this.mostrarErro.set(true);
    }
  }
}