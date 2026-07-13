import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./components/header/header";
import { CustomModalComponent } from './components/custom-modal/custom-modal';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, CustomModalComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('hamburgueria-xadrez');
}
