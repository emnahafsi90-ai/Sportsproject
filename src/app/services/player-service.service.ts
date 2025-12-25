import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PlayerServiceService {

  // adresse Backend
  playerUrl:  string="http://localhost:3000/player"

  // HttpClient : bostagi
  constructor(private httpClient: HttpClient) { }

  getAllPlayer(){
    // Req 1 => get All player
    // Res : Array of player
    return this.httpClient.get<{ tab: any, nbr: number }>(this.playerUrl);
  }

  getPlayerById(id:number){
    // Req 2 => get player By Id
    // Res : One Objet
    return this.httpClient.get<{obj: any, msg: string}>(this.playerUrl + "/" + id);

  }

  deletePlayer(id:number){
    // Req 3 => delete player By Id
    // Res : true/false || delete/not delete
    return this.httpClient.delete<{ obj: string, isDeleted: boolean }>(this.playerUrl + "/" + id);

  }

  addPlayer(obj:any){
    // Req 4 => delete player By Id
    // Res : create Objet || true/false || add/not added
        return this.httpClient.post<{ msg: string }>(this.playerUrl, obj);

  }
  editPlayer(newobj:any){
    // Req 5 => delete player By Id
    // Res : true/false || Edited/not Edited
        return this.httpClient.put<{ msg: string }>(this.playerUrl, newobj);

  }
}
