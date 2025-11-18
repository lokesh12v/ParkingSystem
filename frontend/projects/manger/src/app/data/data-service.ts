import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
 
  private apiUrl = '/api'; // proxy will forward this to backend
 
  constructor(private http: HttpClient) { }

  getFlats(blockName?: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/flats`);
  }

  getParkings(): Observable<any> {
    return this.http.get(`${this.apiUrl}/parkings`);
  }

  viewParkings(flatid: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/flats/${flatid}/parkings`);
  }

 totalcount(): Observable<any> {
    return this.http.get(`${this.apiUrl}/count`);
  }

viewSlots(parkingid: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/parkings/${parkingid}/slots`);
  }

getblocks(): Observable<any> {
    return this.http.get(`${this.apiUrl}/blocks`);
  }

// getFlatsByBlock(blockName: string): Observable<any[]> {
//     return this.http.get<any[]>(`${this.apiUrl}/blocks/${blockName}/flats`);
//   }

 getFlatsByBlock(blockid: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/blocks/${blockid}/flats`);
  }


}
