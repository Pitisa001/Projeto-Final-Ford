import { Injectable, signal, computed, effect } from '@angular/core';


export interface PedidoHistorico {
  id: string;
  data: string;
  itens: any[];
  total: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  itensNoCarrinho = signal<any[]>([]);


  historicoPedidos = signal<PedidoHistorico[]>(this.carregarHistoricoInicial());

  quantidadeTotal = computed(() => this.itensNoCarrinho().reduce((acc, item) => acc + item.quantidade, 0));
  valorTotal = computed(() => this.itensNoCarrinho().reduce((acc, item) => acc + (item.preco * item.quantidade), 0));

  constructor() {

    effect(() => {
      localStorage.setItem('historico_pedidos_rei_burguers', JSON.stringify(this.historicoPedidos()));
    });
  }


  private carregarHistoricoInicial(): PedidoHistorico[] {
    const dados = localStorage.getItem('historico_pedidos_rei_burguers');
    return dados ? JSON.parse(dados) : [];
  }

  adicionarAoCarrinho(lanche: any) {
    const carrinhoAtual = this.itensNoCarrinho();
    const itemExistente = carrinhoAtual.find(item => item.id === lanche.id);


    const lancheComCategoria = {
      categoria: lanche.categoria || 'Premium 🥩',
      ...lanche
    };

    if (itemExistente) {
      itemExistente.quantidade++;
      this.itensNoCarrinho.set([...carrinhoAtual]);
    } else {
      this.itensNoCarrinho.set([...carrinhoAtual, { ...lancheComCategoria, quantidade: 1 }]);
    }
  }

  declararXequeMate() {
    if (this.itensNoCarrinho().length === 0) return;


    const mesesDoAno = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    const mesAtual = mesesDoAno[new Date().getMonth()];


    const itensComMes = this.itensNoCarrinho().map(item => ({
      ...item,
      mes: mesAtual
    }));

    const novoPedido: PedidoHistorico = {
      id: Math.random().toString(36).substring(2, 11).toUpperCase(),
      data: new Date().toLocaleDateString('pt-BR'),
      itens: itensComMes,
      total: this.valorTotal()
    };


    this.historicoPedidos.set([novoPedido, ...this.historicoPedidos()]);
    this.itensNoCarrinho.set([]); // Limpa o tabuleiro (carrinho)
  }
}