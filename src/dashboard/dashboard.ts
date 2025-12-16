import { Component } from '@angular/core';
import { Heroe } from '../app/heroe';
import { CommonModule } from '@angular/common';
import { GestionarHeroes } from '../servicios/gestionar-heroes';
import { HeroeSearch } from '../heroe-search/heroe-search';
import { RouterOutlet, RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule,RouterModule,HeroeSearch],
  templateUrl: './dashboard.html',
  styleUrls: [ './dashboard.css' ]
})
export class Dashboard {
  heroes: Heroe[] = [];

  constructor(private gestionarHeroes: GestionarHeroes) { }

  ngOnInit() {
    this.getHeroes();
  }

  getHeroes(): void {
    this.gestionarHeroes.getHeroes()
      .subscribe(heroes => this.heroes = heroes.slice(1, 5));
  }
}