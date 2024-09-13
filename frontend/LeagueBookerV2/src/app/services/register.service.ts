import { Injectable } from '@angular/core';
import { RegisterForm } from '../models/register/register.model';
import { RegisterResponse } from '../models/register/register-response.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { apiEnvironment } from '../environments/apiEnvironment';
import { UploadResponse } from '../models/uploads/uploads-response.model';
import { switchMap, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {
  private apiUrl = apiEnvironment.apiUrl

  constructor(private http:HttpClient) { }

  signUp(registerData:RegisterForm): Observable<RegisterResponse>{
    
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
    
    return this.http.post<UploadResponse>(`${this.apiUrl}/upload/single/perfil`, formData).pipe(
      switchMap((uploadResponse : UploadResponse) => {

        // Usa la respuesta de la primera solicitud para construir la segunda solicitud
        // Por ejemplo, si necesitas el nombre del archivo o algún identificador
        const fileName = uploadResponse.fileName; // Asumiendo que recibes el nombre del archivo

        // Crear FormData para la segunda solicitud si es necesario

        formData.append('fileName', fileName);

        // Segunda solicitud: Subida de archivo
        return this.http.post<RegisterResponse>(`${this.apiUrl}/auth/register`, formData).pipe(
          map((registerResponse : RegisterResponse  )=> {
            // Combina o manipula las respuestas según sea necesario
            return registerResponse 
          })
        );
      })
    );
  }
}
