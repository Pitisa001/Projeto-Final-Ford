import { Component, signal, computed, inject } from '@angular/core';
import { CartService } from '../../services/cart';
import { HeroComponent } from '../hero/hero';

interface ItemCardapio {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  categoria: 'burgers' | 'acompanhamentos' | 'bebidas';
  imagem: string;
}

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [HeroComponent],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class MenuComponent {
  cartService = inject(CartService);

  categoriaAtiva = signal<string>('todos');

  itens = signal<ItemCardapio[]>([
    {
      id: 1,
      nome: 'O Rei (Grand Master)',
      descricao: 'Blend artesanal de 200g, cheddar duplo, bacon crocante, cebola caramelizada e molho secreto.',
      preco: 38.90,
      categoria: 'burgers',
      imagem: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500'
    },
    {
      id: 2,
      nome: 'A Rainha (Premium)',
      descricao: 'Blend de 160g, queijo brie derretido, geleia de pimenta artesanal e rúcula fresca.',
      preco: 36.50,
      categoria: 'burgers',
      imagem: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=500'
    },
    {
      id: 3,
      nome: 'O Cavalo (Smash)',
      descricao: 'Dois smash burgers de 90g, queijo prato, picles da casa e maionese de ervas.',
      preco: 26.90,
      categoria: 'burgers',
      imagem: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?q=80&w=500'
    },
    {
      id: 4,
      nome: 'Peão Clássico',
      descricao: 'Hambúrguer tradicional de 120g, queijo prato derretido e maionese defumada.',
      preco: 22.00,
      categoria: 'burgers',
      imagem: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=500'
    },
    {
      id: 5,
      nome: 'Torre de Batata',
      descricao: 'Porção generosa de batatas rústicas com cheddar cremoso e farofa de bacon.',
      preco: 19.90,
      categoria: 'acompanhamentos',
      imagem: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=500'
    },
    {
      id: 6,
      nome: 'Poção do Mestre (Soda)',
      descricao: 'Soda artesanal italiana sabor Maçã Verde ou Cranberry.',
      preco: 9.90,
      categoria: 'bebidas',
      imagem: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=500'
    }
  ]);

  itensFiltrados = computed(() => {
    const categoria = this.categoriaAtiva();
    if (categoria === 'todos') {
      return this.itens();
    }
    return this.itens().filter(item => item.categoria === categoria);
  });

  mudarCategoria(novaCategoria: string) {
    this.categoriaAtiva.set(novaCategoria);
  }

 
  adicionarAoCarrinho(lanche: ItemCardapio) {
    this.cartService.adicionarAoCarrinho(lanche);
  }
}