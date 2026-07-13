import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-status-pedido',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './status-pedido.html',
  styleUrl: './status-pedido.css'
})
export class StatusPedidoComponent implements OnInit, OnDestroy {
  faseAtual = signal<number>(1);
  intervaloTempo: any;

  ngOnInit() {
    this.intervaloTempo = setInterval(() => {
      if (this.faseAtual() < 3) {
        this.faseAtual.update(fase => fase + 1); 
      } else {
        clearInterval(this.intervaloTempo); 
      }
    }, 5000);
  }

  ngOnDestroy() {
    if (this.intervaloTempo) {
      clearInterval(this.intervaloTempo);
    }
  }
}