import { Component, OnInit } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';

import { Heroe } from '../app/heroe';
import { GestionarHeroes } from '../servicios/gestionar-heroes';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-heroe-search',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './heroe-search.html',
  styleUrls: ['./heroe-search.css']
})
export class HeroeSearch implements OnInit {
  heroes$!: Observable<Heroe[]>;
  private searchTerms = new Subject<string>();

  constructor(private gestionarHeroes: GestionarHeroes) {}

  // Push a search term into the observable stream.
  search(term: string): void {
    this.searchTerms.next(term);
  }

  ngOnInit(): void {
    this.heroes$ = this.searchTerms.pipe(
      debounceTime(300),          // espera 300ms después de cada tecla pulsada
      distinctUntilChanged(),     // si no hay cambios no hace nada
      switchMap((term: string) => this.gestionarHeroes.searchHeroes(term)),
    );
  }

  // trackBy para que *ngFor funcione correctamente
  trackById(index: number, heroe: Heroe): number {
    return heroe.id;
  }
}
