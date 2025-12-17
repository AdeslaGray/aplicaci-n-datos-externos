import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PokeService {
  private base = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) {}

  getPokemonList(limit = 20, offset = 0): Observable<any> {
    return this.http.get(`${this.base}/pokemon?limit=${limit}&offset=${offset}`);
  }

  getPokemon(nameOrId: string): Observable<any> {
    return this.http.get(`${this.base}/pokemon/${nameOrId}`);
  }

  getPokemonListWithSprites(limit = 20, offset = 0): Observable<any[]> {
    return this.getPokemonList(limit, offset).pipe(
      map((res: any) => res.results.map((p: any) => this.getPokemon(p.name))),
      (source$) => forkJoin(source$)
    );
  }
}
