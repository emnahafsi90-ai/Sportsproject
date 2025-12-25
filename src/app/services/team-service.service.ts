import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TeamServiceService {

  teamUrl:string = "http://localhost:3000/team"

  constructor(private httpClient: HttpClient) { }

  getAllTeam(){
    // Req 1 => get All team
    // Res : Array of team
    return this.httpClient.get<{ tab: any, nbr: number }>(this.teamUrl);
  }

  getTeamById(id:any){
    // Req 2 => get team By Id
    // Res : One Objet
    return this.httpClient.get<{ obj: any, msg: string }>(this.teamUrl + "/" + id);

  }

  deleteTeam(id:number){
    // Req 3 => delete team By Id
    // Res : true/false || delete/not delete
    return this.httpClient.delete<{ obj: any, msgRes: string}>(this.teamUrl + "/" + id);

  }

  addTeam(obj:any){
    // Req 4 => delete team By Id
    // Res : create Objet || true/false || add/not added
        return this.httpClient.post<{ msg: string}>(this.teamUrl, obj);

  }
  editTeam(newobj:any){
    // Req 5 => delete team By Id
    // Res : true/false || Edited/not Edited
        return this.httpClient.put<{ msg: string}>(this.teamUrl, newobj);

  }

}
