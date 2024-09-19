import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { apiEnvironment } from '../environments/apiEnvironment';

@Injectable({
  providedIn: 'root'
})
export class NewService {
  private apiUrl = apiEnvironment.apiUrl
  constructor(private http:HttpClient) { }
  //No se si sirva alguno que de todas? pero igual lo hice xd
  getAllNews(){

    return this.http.get(`${this.apiUrl}/news`)
  }

  getFeaturedNews(){
    return this.http.get(`${this.apiUrl}/news/featured`)
  }
  
  getNormalNews(){
    return this.http.get(`${this.apiUrl}/news/normal`)
  }
}
