import { Inject, inject, NgModule } from '@angular/core';
import { RouterModule, Routes, } from '@angular/router';

import { Flat } from './flat/flat';
import { Home } from './home/home';
import { Parking } from './parking/parking';
import { Slot } from './slot/slot';
import { FlatServices } from './Sevices/flat-services';
import { ParkingServices } from './Sevices/parking-services';
import { SlotServices } from './Sevices/slot-services';
import { DataService } from './data/data-service';
import { HomeServices } from './Sevices/home-services';
import { Blocks } from './blocks/blocks';
import { BlockServices } from './Sevices/block-services';
import { Addslot } from './addslot/addslot';


const routes: Routes = [
  {path:"",component:Home},

   {
    path: "blocks/:blockid/flats",
    component: Flat,
    resolve: {
      flats: (route: any) => inject(DataService).getFlatsByBlock(route.params["blockid"])
    }
  },

  // { 
  //   path: 'blocks/:blockName/flats', 
  //   component: Flat,
  //   resolve: { 
  //     flats: (route: any) => inject(BlockServices).getFlatsByBlock(route.params['blockName']) 
  //   } 
  // },

  
  
  {path:"blocks",component:Blocks,
    resolve:{
    blocks: ()=>inject(BlockServices).blockdata
    }
  },

  {path:"flat",component:Flat,
    resolve:{
    flats: ()=>inject(FlatServices).flatdata
            }
  },

 {path:"parking",component:Parking,
  resolve:{
  parkings: ()=>inject(ParkingServices).parkingdata
  }
 },

 {path:"flat/:flatid/parkings",component:Parking,
  resolve:{
  parkings: (route:any)=>inject(ParkingServices).viewparkings(route.params["flatid"])
  }
 },



{path:"parkings/:parkingid/slots",component:Slot,
  resolve
  :{
  slots: (route:any)=>inject(SlotServices).viewslots(route.params["parkingid"])
  }},

{
path:"parkings/:parkingid/slots/addslot",component:Addslot,
},


 {path:".",component:Home}

];

@NgModule({
  imports: [RouterModule.forRoot(routes, { bindToComponentInputs: true})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
