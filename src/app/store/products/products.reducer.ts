import { createReducer, on } from '@ngrx/store';
import { Iproduct } from '../../model/iproduct';
import { addProduct, deleteProduct, loadingProductFailure, loadingProducts, loadingProductSuccess, updateProduct } from './product.action';
import { createEntityAdapter, EntityState } from '@ngrx/entity';
import { flatMap } from 'rxjs';


// export interface IProductState{
//   isLoading:boolean,
//   products:Iproduct[],
//   error:string|null,
// }


// const intialState:IProductState = {
//   isLoading:false,
//   products:[],
//   error:null,
// }

// /* Store:

// isloading:false;
// products:[]
// error: null

// */

// export const productReducer=createReducer(
//   intialState,
//   on(loadingProducts,(state,action)=>({...state,isLoading:true})),
//   on(loadingProductSuccess,(state,action)=>({...state,isLoading:false,products:action.payload})),
//   on(loadingProductFailure,(state,action)=>({...state,isLoading:false,error:action.error}))
// )


export interface  IProductState extends EntityState<Iproduct>{
  isLoading:boolean,
  error:string| null,
}


export const productAdapter=createEntityAdapter<Iproduct>({
  selectId:(product)=>product.price,
  sortComparer:(a,b)=>a.price-b.price
});

export const intialState=productAdapter.getInitialState({
  isLoading:false,
  error:null,
})

export const productReducer=createReducer(
  intialState,
  on(loadingProducts,(state,action)=>({...state,isLoading:true})),
  on(loadingProductSuccess,(state,action)=>(productAdapter.setAll(action.payload,{...state,isLoading:false}))),
  on(loadingProductFailure,(state,action)=>({...state,error:action.error,isLoading:false})),
  on(updateProduct,(state,action)=>productAdapter.updateOne(action.product,state)),
  on(deleteProduct,(state,action)=>productAdapter.removeOne(action.id,state)),
  on(addProduct,(state,action)=>productAdapter.addOne(action.product,state))
)

