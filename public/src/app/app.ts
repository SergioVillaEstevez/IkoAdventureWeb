import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navegador } from "./components/navegador/navegador";

@Component({
  selector: 'app-root',
  imports: [Navegador],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('iko-web');
}
