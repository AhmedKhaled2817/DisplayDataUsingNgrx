import { createFeatureSelector, createSelector } from '@ngrx/store';
import { IStore } from "../../model/store.model"
import { IProductState, productAdapter } from './products.reducer';


// export const allProductSelector=(state:IStore)=>state.products

// export const productStateSelector=createFeatureSelector<IProductState>("products");


// export const allProductsSelector=createSelector(
//   productStateSelector,
//   ({products})=>products
// )


export const productStateSelector=createFeatureSelector<IProductState>("products");

export const {selectAll,selectEntities,selectIds,selectTotal}=productAdapter.getSelectors(productStateSelector)


export const highPriceProductsSelector=createSelector(
  selectAll,
  (products)=>products.filter((p)=>p.price>100)
)


