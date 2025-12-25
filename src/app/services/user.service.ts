import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  userUrl: string = "http://localhost:3000/user";
  constructor(private httpClient: HttpClient) { }

  login(obj: any) {
    return this.httpClient.post<{ msg: string, user: string }>(this.userUrl + "/login", obj);
  }

  signup(obj: any, photo: File) {
    //fData : 9offa
    let fData = new FormData();
    // fData.append(key , value)
    // LS.setItem(key, value)
    fData.append("img",photo);
    fData.append("FirstName",obj.FirstName); 
    fData.append("LastName",obj.LastName); 
    fData.append("email",obj.email); 
    fData.append("password",obj.password); 
    fData.append("phone",obj.phone); 
    fData.append("role",obj.role); 
    return this.httpClient.post<{ msg: string, isAdded: boolean }>(this.userUrl + "/signup", fData)
  }

  getAllUser(){
    return this.httpClient.get<{ tab: any, nbr: number }>(this.userUrl);
  }

   getByIdUser(id: any){
    return this.httpClient.get<{ obj: any, msg:string }>(this.userUrl + "/" + id);
  }
}
