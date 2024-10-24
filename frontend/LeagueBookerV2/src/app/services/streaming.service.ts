import { Injectable } from '@angular/core';
import { apiEnvironment } from '../environments/apiEnvironment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class StreamingService {
  private apiUrl = apiEnvironment.apiUrl
  constructor(private http:HttpClient) { }


 generateCredentials(id:number){
  return this.http.get(`${this.apiUrl}/createCredentials/streaming/${id}`)
 }
 getCredentials(id:number){
  return this.http.get(`${this.apiUrl}/streaming/${id}`)
 }

}
