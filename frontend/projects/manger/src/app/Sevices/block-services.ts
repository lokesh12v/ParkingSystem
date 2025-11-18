import { Injectable } from '@angular/core';
import { DataService } from '../data/data-service';

@Injectable({
  providedIn: 'root'
})
export class BlockServices {

  constructor(private blockDataService:DataService) { }

   get blockdata() {
    return this.blockDataService.getblocks();
  }

  // getFlatsByBlock(blockName: string) {
  //   return this.blockDataService.getFlatsByBlock(blockName);
  // }


}
