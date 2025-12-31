import { Params } from '@angular/router';
import { Store } from '@ngrx/store';
import { Component, inject, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { selectRouteParam, selectRouteParams } from '../../store/router/router.selectors';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.scss',
})
export class Details implements OnInit {

  private store=inject(Store);

  // params$!:Observable<Params>;


   param$!:Observable<string| undefined>;

  ngOnInit(): void {
    // this.params$=this.store.select(selectRouteParams);
    this.param$=this.store.select(selectRouteParam('id'));

    // this.params$.subscribe((p)=>{
    //   console.log(p)
    // })


    this.param$.subscribe((id)=>{
      console.log('id',id)
    })

  }



}
