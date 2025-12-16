import { Component } from '@angular/core';
import { GestionarMensajes } from '../servicios/gestionar-mensajes';

@Component({
  selector: 'app-mensajes',
  imports: [],
  templateUrl: './mensajes.html',
  styleUrl: './mensajes.css',
})
export class Mensajes {
  constructor(public miServicio: GestionarMensajes) { }
}
