import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MatchService {
  // backend adresse (adresse de distination du backend)
  matchUrl: string = "http://localhost:3000/matches"

  // HttpClient : bostagi;
  constructor(private httpClient: HttpClient) { }

  getAllMatch() {
    // Req 1 => get All Match
    // Res : Array of Match
  
    return this.httpClient.get<{ tab: any, nbr: number }>(this.matchUrl);
  }

  getMatchById(id: any) {
    // Req 2 => get Match By Id
    // Res : One Objet
    return this.httpClient.get<{ obj: any, msg: string }>(this.matchUrl + "/" + id);

  }

  deleteMatch(id: number) {
    // Req 3 => delete Match By Id
    // Res : true/false || delete/not delete
    return this.httpClient.delete<{ obj: string, isDeleted: boolean }>(this.matchUrl + "/" + id);

  }

  addMatch(obj: any) {
    // Req 4 => delete Match By Id
    // Res : create Objet || true/false || add/not added
    return this.httpClient.post<{ msg: string }>(this.matchUrl, obj);

  }
  editMatch(newobj: any) {
    // Req 5 => Edit Match 
    // Res : true/false || Edited/not Edited
    return this.httpClient.put<{ msg: string }>(this.matchUrl, newobj)

  }

  SearchByName(obj: any) {
    // Req:1 => get search
    // Res : 
    return this.httpClient.post<{ tab: any, msg: string }>(this.matchUrl + "/search" , obj);
  }

}


