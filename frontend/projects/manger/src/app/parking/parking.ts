import { Component, Input } from '@angular/core';
import { ParkingServices } from '../Sevices/parking-services';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'manager-parking',
  standalone: false,
  templateUrl: './parking.html',
  styleUrl: './parking.scss',
})
export class Parking {
// data=[{
//   ParkingNo:1,
//   flatNo:"001",
//   slots:3
// },
// {
//   ParkingNo:2,
//   flatNo:"001",
//   slots:5
// }
// ]
// public parkingdata:any;
// constructor(private parkingservice:ParkingServices){
//    this.parkingdata = this.parkingservice.parkingdata;
@Input() public parkings: Array<any>=[];

constructor(private route:ActivatedRoute, private router:Router){}
 
onback(){
  const currentUrl = this.router.url;
  if(currentUrl.match("flat")){
    this.router.navigate(["flat"]);
  }
  else{
    this.router.navigate(["/"]);
}     
}
}
