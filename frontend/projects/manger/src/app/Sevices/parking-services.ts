import { inject, Injectable } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DataService } from '../data/data-service';

@Injectable({
  providedIn: 'root'
})
export class ParkingServices {

  constructor(private parkingDataService:DataService) { }
//  private Parkingdata=[{
//   ParkingNo:1,
//   flatNo:"001",
//   slots:3
// },
// {
//   ParkingNo:2,
//   flatNo:"001",
//   slots:5
// },
// {
//   ParkingNo:3,
//   flatNo:"002",
//   slots:4
// }
// ]

// private parkingDataService=inject(DataService); 
get parkingdata()
{
  return this.parkingDataService.getParkings();
}

viewparkings(flatid:string)
{
  return this.parkingDataService.viewParkings(flatid);
}

}
