import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from "@angular/router";



@Component({
  selector: 'app-navegador',
  standalone: true,
  imports: [RouterLink, RouterOutlet, NgClass],
  templateUrl: './navegador.html',
  styleUrls:[ './navegador.css']
})
export class Navegador {
  corriendo : String = 'public/corriendo.png';

  menuOpen: boolean= false;

  activarMenu(){
    this.menuOpen= !this.menuOpen;
  }
}
