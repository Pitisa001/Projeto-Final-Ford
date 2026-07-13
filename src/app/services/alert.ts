import { Injectable, signal } from '@angular/core';

export interface ModalConfig {
  title: string;
  message: string;
  icon?: string;
  buttonText?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AlertService {
  isOpen = signal<boolean>(false);
  config = signal<ModalConfig>({ title: '', message: '', icon: '⚠️', buttonText: 'OK' });

  show(title: string, message: string, icon: string = '♟️', buttonText: string = 'Confirmar') {
    this.config.set({ title, message, icon, buttonText });
    this.isOpen.set(true);
  }

  close() {
    this.isOpen.set(false);
  }
}