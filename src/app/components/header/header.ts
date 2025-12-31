import { Store } from '@ngrx/store';
import { Component, inject } from '@angular/core';
import {RouterModule } from '@angular/router';
import { Observable } from 'rxjs';
import { Iproduct } from '../../model/iproduct';
// import { allProductsSelector } from '../../store/products/product.selector';
import { AsyncPipe } from '@angular/common';
import { selectAll, selectTotal } from '../../store/products/product.selector';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule,
  AsyncPipe,
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {


  private Store=inject(Store);


  products$!:Observable<number>

  constructor(){
    // this.products$=this.Store.select(allProductsSelector);
    this.products$=this.Store.select(selectTotal)
  }

}
