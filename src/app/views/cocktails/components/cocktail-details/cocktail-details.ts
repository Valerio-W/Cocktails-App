import {Component, input, model, output} from '@angular/core';
import {Cocktail} from '../../../../shared/interfaces';

@Component({
  selector: 'app-cocktail-details',
  imports: [],
  templateUrl: './cocktail-details.html',
  styleUrl: './cocktail-details.scss'
})
export class CocktailDetailsComponent {
  cocktail= input.required<Cocktail>();
  isLiked = input.required<boolean>();
  likeCocktail = output<string>();
  unlikeCocktail = output<string>();
}
