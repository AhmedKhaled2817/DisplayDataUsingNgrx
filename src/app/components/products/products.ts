import { Store } from '@ngrx/store';
import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../../services/product-service';
import { Iproduct } from '../../model/iproduct';
import { Router } from '@angular/router';
import { addProduct, deleteProduct, loadingProductFailure, loadingProducts, loadingProductSuccess, updateProduct } from '../../store/products/product.action';
// import { allProductsSelector } from '../../store/products/product.selector';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { selectAll } from '../../store/products/product.selector';

@Component({
  selector: 'app-products',
  standalone:true,
  imports: [
    AsyncPipe
  ],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products implements OnInit {

  private productService=inject(ProductService);

  private router=inject(Router);

  private store=inject(Store);

  products!:Observable<Iproduct[]>

  ngOnInit(): void {
    this.store.dispatch(loadingProducts());

    this.productService.getAllProducts().subscribe({
      next:(val)=>{
        this.store.dispatch(loadingProductSuccess({payload:val}));
      },
      error:(err)=>{
        this.store.dispatch(loadingProductFailure({error:err.message}));
      }
    })
    // this.products=this.store.select(allProductsSelector)
    this.products=this.store.select(selectAll);

  }


  navigateToProductDetails(id:number):void{
    this.router.navigate(['/details',id]);
    // this.router.navigateByUrl(`/details/${id}`);
  }

  updateSignalProduct():void{
    this.store.dispatch(updateProduct({product:{id:1,changes:{price:200}}}));
  }

  deleteSignalProduct():void{
    this.store.dispatch(deleteProduct({id:2}))
  }

  addSignalProduct():void{
    this.store.dispatch(addProduct({product:{id:888,title:"new product",price:400,description:"this is new product",category:"electronics" ,image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",rating:{rate:4.5,count:100} }}))
  }
}
