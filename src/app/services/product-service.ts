import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Iproduct } from '../model/iproduct';

@Injectable({
  providedIn: 'root',
})
export class ProductService {

  private url='https://fakestoreapi.com/products';

  private http=inject(HttpClient);

  getAllProducts():Observable<Iproduct[]>{
    return this.http.get<Iproduct[]>(this.url);
  }

  getById(id:number):Observable<Iproduct>{
    return this.http.get<Iproduct>(`${this.url}/${id}`);
  }

}
