import { Component, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CartService, PedidoHistorico } from '../../services/cart';

@Component({
  selector: 'app-historico',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './historico.html',
  styleUrl: './historico.css'

})
export class HistoricoComponent {
  cartService = inject(CartService);
  router = inject(Router);


  pedidos = this.cartService.historicoPedidos;

  pedirNovamente(pedido: PedidoHistorico) {
    pedido.itens.forEach((item: any) => {
      for (let i = 0; i < item.quantidade; i++) {
        this.cartService.adicionarAoCarrinho(item);
      }
    });

    this.router.navigate(['/carrinho']);
  }
}