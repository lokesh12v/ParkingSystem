import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Flat } from './flat/flat';
import { Home } from './home/home';
import { Parking } from './parking/parking';
import { Slot } from './slot/slot';
import { withComponentInputBinding } from '@angular/router';
import { HttpClientModule, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { CountTransformPipe } from './Pipes/count-transform-pipe';
import { Blocks } from './blocks/blocks';
import { Addslot } from './addslot/addslot';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    App,
    Flat,
    Home,
    Parking,
    Slot,
    CountTransformPipe,
    Blocks,
    Addslot
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule
   
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),   
  ],
  bootstrap: [App]
})
export class AppModule { }
