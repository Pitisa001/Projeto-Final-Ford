import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router'; 
import { CartService } from '../../services/cart';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {
  cartService = inject(CartService);
  authService = inject(AuthService); 
  private router = inject(Router); 
  
 
  quantidadeNoCarrinho = this.cartService.quantidadeTotal;

  nomeLoja = 'Rei Burguers';

 
  menuAberto = false;


  alternarMenu() {
    this.menuAberto = !this.menuAberto;
  }

 
  sairDoJogo() {
    this.menuAberto = false; 
    this.authService.sairDoJogo(); 
    this.router.navigate(['/menu']); 
  }
}