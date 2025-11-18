import { inject, Injectable } from '@angular/core';
import { DataService } from '../data/data-service';

@Injectable({
  providedIn: 'root'
})
export class FlatServices {
  constructor(private flatsDataService: DataService) {}
  // private Flatdata = [{
  //   FlatNo: "001",
  //   FloorNo: "1",
  //   Block: "A"
  // },
  // {
  //   FlatNo: "002",
  //   FloorNo: "1",
  //   Block: "A"
  // },
  // {
  //   FlatNo: "003",
  //   FloorNo: "1",
  //   Block: "B"
  // }
  // ]
  // private Flatdata="/api/flats";
  // private flatsDataService = inject(DataService);

  get flatdata() {
    return this.flatsDataService.getFlats();
  }

   getFlatsByBlock(blockid: string) {
    return this.flatsDataService.getFlatsByBlock(blockid);
  }
}
