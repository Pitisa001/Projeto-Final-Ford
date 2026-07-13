import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertService } from '../../services/alert';

@Component({
  selector: 'app-custom-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './custom-modal.html',
  styleUrl: './custom-modal.css'
})
export class CustomModalComponent {
  alertService = inject(AlertService);
}