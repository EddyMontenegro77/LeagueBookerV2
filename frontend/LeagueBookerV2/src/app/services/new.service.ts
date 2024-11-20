import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { apiEnvironment } from '../environments/apiEnvironment';
import { NewsModel } from '../models/News/new.model';
import { catchError, Observable, switchMap } from 'rxjs';
import {map } from 'rxjs/operators';
import { RegisterResponse } from '../models/register/register-response.model';
import { UploadResponse } from '../models/uploads/uploads-response.model';
import { newResponse } from '../models/News/createNew-response.model';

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

  getNewById(id:number){
    return this.http.get(`${this.apiUrl}/news/${id}`)
  }

  createNew(registerData: NewsModel): Observable<newResponse>{
      
    const formData = new FormData();

    // Recorre las propiedades del objeto registerData y agrégalas al FormData
    Object.keys(registerData).forEach(key => {
      const value = (registerData as any)[key];
      
      // Si el valor es un objeto de tipo File, como para subir imágenes
      
      if (value instanceof File) {
        formData.append(key, value, value.name);
      } else {
        formData.append(key, value);
      }
    });
    
    return this.http.post<UploadResponse>(`${this.apiUrl}/upload/single/new`, formData).pipe(
      switchMap((uploadResponse : UploadResponse) => {


        const fileName = uploadResponse.fileName; // Asumiendo que recibes el nombre del archivo
        
        // Crear FormData para la segunda solicitud si es necesario

        formData.append('imageUrl', fileName);

        // Segunda solicitud: Subida de archivo
        return this.http.post<newResponse>(`${this.apiUrl}/news/create`, formData).pipe(
          map((registerResponse : newResponse  )=> {
            return registerResponse 
          })
        );
      })
    );
  
  }
}
