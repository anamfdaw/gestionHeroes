import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders }   from '@angular/common/http';
//Observabe porque la llamada al servicio no puede ser síncrona
import { Observable,of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import {LISTAHEROES} from '../app/prueba-heroes'
import {Heroe} from '../app/heroe'
import { GestionarMensajes } from '../servicios/gestionar-mensajes';

//Comunica a Angular de que el componente podría tener inyectadas dependencias
@Injectable({
  //Indica que el servicio se provee a nivel raíz
  providedIn: 'root',
})
export class GestionarHeroes {

  private serviceUrl = '/heroes.json';
  private apiRestUrl = 'http://localhost:2525/heroes';  // en producción /heroes
  private httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };
  
  /*EL constructor recibe como parámetro un objeto HttpCient (se le inyecta, para no tener que instanciarlo en cada elemento que lo necesite) */
  constructor(private mensajeServicio: GestionarMensajes, private http: HttpClient) { }
  getHeroes(): Observable<Heroe[]>{
    this.mensajeServicio.add('Servicio heores: recuperando heroes');
    /*API HttpClient permite hacer peticiones AJAX (en este caso un archivo json almacenado dentro del servidor) */
    return this.http.get<Heroe[]>(this.apiRestUrl)
      .pipe(
          tap(_ => console.log('fetched heroes')),
          catchError(this.handleError<Heroe[]>('getHeroes', []))
      );
  }

  getHeroe(id: number): Observable<Heroe|undefined> {
    this.mensajeServicio.add('Servicio heores: leyendo heroe con id=${id}');
    const heroe=LISTAHEROES.find(heroe => heroe.id === id);
    return this.http.get<Heroe>(this.apiRestUrl + '/' + id)
      .pipe(
          tap(_ => console.log('fetched heroe')),
          catchError(this.handleError<Heroe>('getHeroe'))
      );
  }

  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
            console.error(error); // log to console instead
            console.log(`${operation} failed: ${error.message}`);
            return of(result as T);
    };
  }
  actualizarHeroe(heroe: Heroe): Observable<any> {
    return this.http.put(this. apiRestUrl, heroe, this.httpOptions)
    .pipe(
        tap(_ => console.log(`Héroe actualizado id=${heroe.id}`)),
        catchError(this.handleError<any>('actualizarHeroe'))
    );
  }
  addHeroe(heroe: Heroe): Observable<Heroe> {
    return this.http.post<Heroe>(this.apiRestUrl, heroe, this.httpOptions).pipe(
           tap((nuevoHeroe: Heroe) => console.log(`Héroe añadido w/ id=${nuevoHeroe.id}`)),
           catchError(this.handleError<Heroe>('addHeroe'))
      );
}
deleteHeroe(heroe: Heroe | number): Observable<Heroe> {
   const id = typeof heroe === 'number' ? heroe : heroe.id;
   const url = `${this.apiRestUrl}/${id}`;

   return this.http.delete<Heroe>(url, this.httpOptions).pipe(
             tap(_ => console.log(`Heroe borrado id=${id}`)),
             catchError(this.handleError<Heroe>('deleteHeroe'))
   );
}
searchHeroes(textoABuscar: string): Observable<Heroe[]> {
  if (!textoABuscar.trim()) {
     // if not search term, return empty hero array.
     return of([]);
   }
   return this.http.get<Heroe[]>(`${this.apiRestUrl}/?nombre=${textoABuscar}`).pipe(
          tap(x => x.length ?
               console.log(`Heroes encontrados  "${textoABuscar}"`) :
               console.log(`No se han encontrado heroes "${textoABuscar}"`)),
        catchError(this.handleError<Heroe[]>('searchHeroes', []))
   );
}
}
