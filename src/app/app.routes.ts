import { Routes } from '@angular/router';
import { Products } from './components/products/products';
import { Details } from './components/details/details';
import { Home } from './components/home/home';

export const routes: Routes = [
  {path:'' ,redirectTo:'home',pathMatch:'full'},
  {path:'home',component:Home},
  {path:'products',component:Products},
  {path:'details/:id',component:Details}
];
