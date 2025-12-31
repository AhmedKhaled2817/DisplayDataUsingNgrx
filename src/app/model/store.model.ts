import { Iproduct } from "./iproduct";

export interface IStore{
  counter:number,
  products:{
    products:Iproduct[],
    isLoading:boolean,
    error:string| null,
  }
}
