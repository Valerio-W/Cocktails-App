import {Route, Routes} from '@angular/router';
import {CocktailsComponent} from './views/cocktails/cocktails/cocktails'

export const routes: Routes= [
  {
    path: 'cocktails',
    component: CocktailsComponent
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'cocktails',
  },
  // {
  //   path: '**',
  //   component: NotFoundComponent,
  // },
]
