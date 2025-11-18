import { Injectable } from '@angular/core';
import { DataService } from '../data/data-service';

@Injectable({
  providedIn: 'root'
})
export class HomeServices {
  

  constructor(private homeDataService:DataService) { }

 totalcount() {
    return this.homeDataService.totalcount();
  }
}
