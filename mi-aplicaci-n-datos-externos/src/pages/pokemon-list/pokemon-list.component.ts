import { Component, OnInit } from '@angular/core';
import { PokeService } from '../../service/poke.service';

@Component({
  selector: 'app-pokemon-list',
  templateUrl: './pokemon-list.component.html',
  styleUrls: ['./pokemon-list.component.scss']
})
export class PokemonListComponent implements OnInit {
  pokemons: any[] = [];
  loading = true;

  constructor(private poke: PokeService) {}

  ngOnInit(): void {
    this.poke.getPokemonListWithSprites(20, 0).subscribe({
      next: (data: any[]) => {
        this.pokemons = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}
