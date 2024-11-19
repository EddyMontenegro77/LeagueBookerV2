import { Injectable } from '@angular/core';
import { apiEnvironment } from '../environments/apiEnvironment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class StreamingService {
  private apiUrl = apiEnvironment.apiUrl
  constructor(private http:HttpClient) { }


 generateCredentials(id:number,id_friendlyMatch:number){
  return this.http.get(`${this.apiUrl}/streaming/createCredentials/${id}/${id_friendlyMatch}`)
 }
 getCredentials(id:number){
  return this.http.get(`${this.apiUrl}/streaming/${id}`)
 }
 getUserID(id:number){
  return this.http.get(`${this.apiUrl}/streaming/watch/${id}`)
 }

}
