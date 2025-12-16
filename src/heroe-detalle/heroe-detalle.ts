import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Heroe } from '../app/heroe';
import { CommonModule, UpperCasePipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { GestionarHeroes } from '../servicios/gestionar-heroes';

@Component({
  selector: 'app-heroe-detalle',
  standalone: true,
  imports: [CommonModule, FormsModule, UpperCasePipe],
  templateUrl: './heroe-detalle.html',
  styleUrls: ['./heroe-detalle.css'],
})
export class HeroeDetalle {
  @Input() heroe?: Heroe;

  constructor(
    private route: ActivatedRoute,
    private gestionarHeroes: GestionarHeroes,
    private location: Location
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) this.getHeroe(id);
  }

  getHeroe(id: number): void {
    this.gestionarHeroes.getHeroe(id).subscribe((heroe) => (this.heroe = heroe));
  }

  goBack(): void {
    this.location.back();
  }

  save(): void {
    if (this.heroe) {
      this.gestionarHeroes.actualizarHeroe(this.heroe).subscribe();
    }
  }
}
