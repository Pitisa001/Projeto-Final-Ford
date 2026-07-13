import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  authService = inject(AuthService);


  rating = signal<number>(0);
  tituloEnxadrista = signal<string>('Iniciante');
  totalPedidos = signal<number>(0);
  hamburguerFavorito = signal<string>('Nenhum pedido');

  preferencias = signal<any[]>([]);
  historicoMeses = signal<any[]>([]);


  pedidosRealizados: any[] = [];

  ngOnInit() {
    this.carregarHistoricoDoLocalStorage();
  }


  carregarHistoricoDoLocalStorage() {
    const dadosSalvos = localStorage.getItem('historico_pedidos_rei_burguers');

    if (dadosSalvos) {
      const pedidosEstruturados = JSON.parse(dadosSalvos);


      this.pedidosRealizados = [];
      pedidosEstruturados.forEach((pedido: any) => {
        pedido.itens.forEach((item: any) => {

          for (let i = 0; i < item.quantidade; i++) {
            this.pedidosRealizados.push({
              nome: item.nome,
              categoria: item.categoria,
              mes: item.mes
            });
          }
        });
      });
    } else {
      this.pedidosRealizados = [];
    }

    this.calcularEstatisticas();
  }

  calcularEstatisticas() {
    const total = this.pedidosRealizados.length;
    this.totalPedidos.set(total);


    this.rating.set(total * 100);


    if (total >= 10) this.tituloEnxadrista.set('Grande Mestre do Sabor 👑');
    else if (total >= 5) this.tituloEnxadrista.set('Mestre Enxadrista ⚔️');
    else if (total >= 2) this.tituloEnxadrista.set('Cavaleiro do Hambúrguer 🐴');
    else this.tituloEnxadrista.set('Peão Iniciante ♟️');

    if (total === 0) {
      this.hamburguerFavorito.set('Nenhum pedido feito');
      this.preferencias.set([]);
      this.historicoMeses.set([]);
      return;
    }


    const contagemNomes: Record<string, number> = {};
    let maisPedido = '';
    let maxVezes = 0;

    this.pedidosRealizados.forEach(pedido => {

      contagemNomes[pedido.nome] = (contagemNomes[pedido.nome] || 0) + 1;

      if (contagemNomes[pedido.nome] > maxVezes) {
        maxVezes = contagemNomes[pedido.nome];
        maisPedido = pedido.nome;
      }
    });

    this.hamburguerFavorito.set(`${maisPedido} (${maxVezes}x)`);


    const prefs = Object.keys(contagemNomes).map(nomeDoLanche => {
      const quantidadePedida = contagemNomes[nomeDoLanche];

      return {
        categoria: nomeDoLanche,
        quantidade: quantidadePedida,

        porcentagem: Math.round((quantidadePedida / total) * 100)
      };
    });


    prefs.sort((a, b) => b.quantidade - a.quantidade);
    this.preferencias.set(prefs.slice(0, 4));


    const contagemMeses: Record<string, number> = {
      'Jan': 0, 'Fev': 0, 'Mar': 0, 'Abr': 0, 'Mai': 0, 'Jun': 0, 'Jul': 0, 'Ago': 0, 'Set': 0, 'Out': 0, 'Nov': 0, 'Dez': 0
    };

    this.pedidosRealizados.forEach(p => {
      if (contagemMeses[p.mes] !== undefined) {
        contagemMeses[p.mes]++;
      } else {
        contagemMeses[p.mes] = 1;
      }
    });


    const mesesGrafico = Object.keys(contagemMeses)
      .filter(mes => contagemMeses[mes] > 0 || ['Mar', 'Abr', 'Mai', 'Jun', 'Jul'].includes(mes))
      .map(mes => ({
        mes: mes,
        qtd: contagemMeses[mes]
      }))
      .slice(-5);

    this.historicoMeses.set(mesesGrafico);
  }
}