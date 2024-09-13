import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RegisterForm } from '../../models/register/register.model';
import { RegisterService } from '../../services/register.service';
import * as texts from '../../constants/EN/signupEnTexts.json';
import { Router } from '@angular/router';
import { catchError, of } from 'rxjs';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  texts = texts
  fileName = ''
  name: string = 'Diego'
  email: string = 'dbances009@gmail.com'
  password: string = 'Diego1234567'
  confirmPassword: string = 'Diego1234567'
  sex: string = 'M'
  pfp: File | null = null;

  private readonly EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  constructor(private registerService:RegisterService, private router:Router){ }

  signUp() {

      // Pasar validaciones
      if(this.validateData())
      {
        // solicitud HTTP para enviar los datos
        const newUserData  = new RegisterForm(this.name, this.email, this.password,this.confirmPassword ,this.pfp, this.sex, false,)
        console.log(newUserData)
        this.registerService.signUp(newUserData).pipe(
          catchError(error => {
            console.error('Register failed', error);
            alert('Register failer, try again.');
            return of(null); // Return an observable with a default value to handle errors
          })
        ).subscribe({
          next: response => {
            if (response) {
              console.log('Sign Up successful', response);
              this.router.navigate(['/login']);
            }
          },
          error: () => {
            console.error('Unexpected error occurred');
          }
        });
      }
      else
      {
        // Form invalido
        console.log('Form invalido')
      }
  }

  validateData(): boolean {

    // Validación de campos requeridos
    if (!this.name || !this.email || !this.password || !this.confirmPassword || !this.sex) {
      alert('Todos los campos son obligatorios.');
      return false;
    }


    if (!this.EMAIL_REGEX.test(this.email)) {
      alert('Email no es válido.');
      return false;
    }

    // Validación de contraseñas coincidentes
    if (this.password !== this.confirmPassword) {
      alert('Las contraseñas no coinciden.');
      return false;
    }

    // Validación de longitud de la contraseña
    if (this.password.length < 8) {
      alert('La contraseña debe tener al menos 8 caracteres.');
      return false;
    }

    // Validación del archivo de imagen
    /*
    if (!this.pfp) {
      alert('Debe seleccionar una imagen de perfil.');
      return false;
    }
    */

    // Validación del tipo de archivo de imagen (se asegura en onFileSelected)
    const allowedTypes = ['image/jpeg', 'image/png', 'image/bmp'];
    if (this.pfp && !allowedTypes.includes(this.pfp.type)) {
      alert('Solo se permiten imágenes JPEG, PNG, y BMP.');
      return false;
    }

    return true;
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
      if (allowedTypes.includes(file.type)) {
        this.fileName = file.name;
        this.pfp = file; // Asignar el archivo a la propiedad
        console.log('Archivo seleccionado:', file);
      } else {
        alert('Solo se permiten imágenes.');
        input.value = ''; // Restablecer el input de archivo
      }
    }
  }

  signUpWithGoogle(){

  }

}
