import { createAction, props } from '@ngrx/store';
import { Iproduct } from '../../model/iproduct';
import { Update } from '@ngrx/entity';

export const loadingProducts=createAction(
  '[products] loading products'    // { isloading:true}
)

export const loadingProductSuccess=createAction(
  '[products] success',   // {isloading:false, products:products}
  props<{payload:Iproduct[]}>()
)

export const loadingProductFailure=createAction(
  '[products] failure',
  props<{error:string}>()
)

export  const updateProduct=createAction(
  '[products] update',
  // props<{id:number,product:Iproduct}>()
  props<{product:Update<Iproduct>}>()
)

export const deleteProduct=createAction(
  '[products] delete',
  props<{id:number}>()
)

export const addProduct=createAction(
  '[products] add',
  props<{product:Iproduct}>()
)
