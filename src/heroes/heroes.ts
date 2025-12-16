import { Component, OnInit } from '@angular/core';
import { Heroe } from '../app/heroe';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GestionarHeroes } from '../servicios/gestionar-heroes';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-heroes',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: 'heroes.html',
  styleUrls: ['heroes.css'],
})
export class Heroes implements OnInit {
  heroes?: Heroe[];
  selectedHeroe?: Heroe;

  constructor(private gestionarHeroes: GestionarHeroes) {}

  ngOnInit(): void {
    this.getHeroes();
  }

  getHeroes(): void {
    this.gestionarHeroes.getHeroes().subscribe(heroes => this.heroes = heroes);
  }

  add(nombre: string): void {
    nombre = nombre.trim();
    if (!nombre) return;
    this.gestionarHeroes.addHeroe({ nombre } as Heroe).subscribe(heroe => {
      this.heroes?.push(heroe);
    });
  }

  delete(heroe: Heroe): void {
    this.heroes = this.heroes?.filter(h => h !== heroe);
    this.gestionarHeroes.deleteHeroe(heroe).subscribe();
  }
  trackById(index: number, heroe: Heroe): number {
    return heroe.id;
  }
  
}
