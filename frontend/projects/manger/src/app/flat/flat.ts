import { Component, Input, input } from '@angular/core';
import { FlatServices } from '../Sevices/flat-services';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'manager-flat',
  standalone: false,
  templateUrl: './flat.html',
  styleUrl: './flat.scss',
})
export class Flat {
// public data=[{
//   FlatNo:"001",
//   FloorNo:"1",
//   Block:"A"
// },
// {
//   FlatNo:"002",
//   FloorNo:"1",
//   Block:"A"
// },
// {
//   FlatNo:"003",
//   FloorNo:"1",
//   Block:"B"
// }
// ]
@Input() public flats: Array<any> = [];

// public data:any;
// constructor(private flatservice:FlatServices){
//   this.data=this.flatservice.flatdata;
// }

}
