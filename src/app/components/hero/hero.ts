import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Slide {
  id: number;
  url: string;
  alt: string;
}

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class HeroComponent implements OnInit, OnDestroy {
  slides = signal<Slide[]>([
    {
      id: 1,
      url: 'O rei Hamburgue.png',
      alt: 'Hambúrguer O Rei'
    },
    {
      id: 2,
      url: 'Combo Xeque mate hamburgue.png',
      alt: 'Combo Xeque-Mate'
    },
    {
      id: 3,
      url: 'A Rainha Hamburgue.png',
      alt: 'Hambúrguer A Rainha com queijo Brie'
    }
  ]);

  indiceAtual = signal(0);
  private timerId: any;


  ngOnInit() {
    this.timerId = setInterval(() => {
      this.proximoSlide();
    }, 3000); 
  }

  proximoSlide() {
    this.indiceAtual.update(index => (index + 1) % this.slides().length);
  }

  ngOnDestroy() {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
  }
}