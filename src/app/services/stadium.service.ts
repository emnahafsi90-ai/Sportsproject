import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StadiumService {

// backend adresse (adresse de distination du backend)
  stadiumUrl: string = "http://localhost:3000/stadium"


  constructor(private httpClient: HttpClient) { }

  // Get All Stadium
  getAllStadium(){
    // Req 1 
    // Res 1
    return this.httpClient.get<{ tab: any, nbr: number }>(this.stadiumUrl);
  }

// Get Stadium By Id
  getStadiumById(id: any){
     // Req 2 
    // Res 2
   return this.httpClient.get<{ obj: any , msg: string}>(this.stadiumUrl +"/" + id)
  }

  // Delete Stadium
deleteStadium(id: any){
// Req 3 
//Res 3 
return this.httpClient.delete<{ obj: any, isDeleted: boolean }>(this.stadiumUrl +"/" + id)
}

// Added Stadium
addStadium(obj: any){
// Req 4
// Res 4 
return this.httpClient.post<{ msg: string}>(this.stadiumUrl, obj)
}

// Modifier stadium 
editStadium(newObj: any){
  // Req 5 
  // Res 5 
  return this.httpClient.put<{ msg: string }>(this.stadiumUrl, newObj)
}

}

