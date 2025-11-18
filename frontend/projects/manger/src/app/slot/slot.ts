import { Component, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SlotServices } from '../Sevices/slot-services';

@Component({
  selector: 'manager-slot',
  standalone: false,
  templateUrl: './slot.html',
  styleUrl: './slot.scss',
})
export class Slot {
// public data:any;
// constructor(private slotservice:SlotServices){
//   this.data=this.slotservice.slotdata;
// }
@Input() public slots:Array<any> =[];

}
