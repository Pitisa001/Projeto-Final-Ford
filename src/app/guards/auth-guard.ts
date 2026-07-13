import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth'; // Ajuste os caminhos
import { AlertService } from '../services/alert';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const alertService = inject(AlertService);
  const router = inject(Router);

  if (authService.estaLogado()) {
    return true;
  }

  alertService.show(
    'Acesso Negado!',
    'Você precisa entrar no jogo primeiro. ♟️',
    '⚠️',
    'Fazer Login'
  );

  router.navigate(['/login']);
  return false;
};