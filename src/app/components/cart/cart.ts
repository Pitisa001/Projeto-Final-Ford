import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart'; 
import { Router } from '@angular/router'; 

@Component({
  selector: 'app-cart',
  standalone: true,
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class CartComponent {
  cartService = inject(CartService);
  router = inject(Router); 

  itens = this.cartService.itensNoCarrinho; 
  valorTotal = this.cartService.valorTotal;

  finalizarJogada() {
    if (this.itens().length === 0) return;
    
    this.cartService.declararXequeMate(); 
    
    
    this.router.navigate(['/status']);
  }
}