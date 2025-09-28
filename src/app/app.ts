import { Component, signal } from '@angular/core';
import { Navegador } from "./components/navegador/navegador";
import { Inicio } from './pages/inicio/inicio';
import { SobreMi } from './pages/sobre-mi/sobre-mi';
import { Contacto } from './pages/contacto/contacto';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Navegador,Inicio,SobreMi,Contacto, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('iko-web');
}
