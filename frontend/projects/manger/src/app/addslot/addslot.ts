import { Component } from '@angular/core';
import { Slot } from '../slot/slot';
import { Form, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { SlotServices } from '../Sevices/slot-services';

@Component({
  selector: 'manager-addslot',
  standalone: false,
  templateUrl: './addslot.html',
  styleUrl: './addslot.scss',
})
export class Addslot {
  
  addslot:FormGroup;
  parkingid: string = "";

  constructor (private route:ActivatedRoute,private slotServices:SlotServices)
  { 
    this.addslot = new FormGroup({
      SlotName: new FormControl(''),
      VehicleType: new FormControl(''),
      VehicleNumber: new FormControl(''),
    });
  }

  ngOnInit() {
    // Get parking id from URL
    this.parkingid = this.route.snapshot.paramMap.get('parkingid') || "";
    console.log("Parking ID:", this.parkingid);
  }

  onSubmit() {
    const formValue = this.addslot.value; }
}
