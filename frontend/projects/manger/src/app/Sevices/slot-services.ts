import { Injectable } from '@angular/core';
import { DataService } from '../data/data-service';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class SlotServices {
 
  constructor(private slotDataService:DataService) { }

  viewslots(parkingid: string) {
    return this.slotDataService.viewSlots(parkingid);
  }
  
}
