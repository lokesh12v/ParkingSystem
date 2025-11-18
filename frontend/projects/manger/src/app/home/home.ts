import { Component, Input } from '@angular/core';
import { HomeServices } from '../Sevices/home-services';


@Component({
  selector: 'manager-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home { ;

  totalFlats:number = 0;
  totalParkings:number = 0;
  totalBlocks:number = 0;

  constructor(private homeDataService:HomeServices){
   this.homeDataService.totalcount().subscribe(data => {
    this.totalFlats = data.totalFlats;
    this.totalParkings = data.totalParkings;
    this.totalBlocks = data.totalBlocks;
   })
  }
  


 }  
 
