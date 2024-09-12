import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RegisterForm } from '../../models/register.model';
import * as texts from '../../constants/EN/signupEnTexts.json';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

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
  name: string = ''
  email: string = ''
  password: string = ''
  confirmPassword: string = ''
  sex: string = ''
  pfp: File | null = null;

  private readonly EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  signUp() {

      // Pasar validaciones
      if(this.validateData())
      {
        // solicitud HTTP para enviar los datos
        const newUserData  = new RegisterForm(this.name, this.email, this.password, this.pfp, this.sex, false,)
        console.log(newUserData)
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
