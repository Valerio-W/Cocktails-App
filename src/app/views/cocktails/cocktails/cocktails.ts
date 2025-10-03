import {Component, computed, effect, inject, input, signal} from '@angular/core';
import {CocktailsListComponent} from '../components/cocktails-list/cocktails-list';
import {CocktailDetailsComponent} from '../components/cocktail-details/cocktail-details';
import {Cocktail} from '../../../shared/interfaces'
import {cocktails} from '../../../shared/data'
import {CocktailsService} from '../../../shared/services/cocktails';
import {CartService} from '../../../shared/services/cart';

@Component({
  selector: 'app-cocktail',
  imports: [CocktailsListComponent, CocktailDetailsComponent],
  templateUrl: './cocktails.html',
  styleUrl: './cocktails.scss'
})

export class CocktailsComponent {
  cocktailsService = inject(CocktailsService);
  cartService = inject(CartService);
  cocktails = computed(
    () => this.cocktailsService.cocktailsResource.value() || []
  );
  selectedCocktailId = signal<string | null>(null);
  selectedCocktail = computed(() => {
    return this.cocktails().find(({_id}) => _id === this.selectedCocktailId());
  });
  selectedCocktailLiked = computed(() => {
    const selectedCocktailId = this.selectedCocktailId();
    return (
      selectedCocktailId ? this.likedCocktailIds().includes(selectedCocktailId) : false
    );
  });

  likedCocktailIds = computed(() => this.cartService.likedCocktailIds());

  likeCocktail(cocktailId: string){
    this.cartService.likeCocktail(cocktailId);
  }
  unlikeCocktail(cocktailId: string){
    this.cartService.unlikeCocktail(cocktailId);
  }

  constructor() {

  }
}
