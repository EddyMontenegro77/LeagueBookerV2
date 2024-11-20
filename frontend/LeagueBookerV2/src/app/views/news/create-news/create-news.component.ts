import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import * as texts from '../../../constants/EN/createNewsEnTexts.json'
import { NewsModel } from '../../../models/News/new.model';
import { NewService } from '../../../services/new.service';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-news',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-news.component.html',
  styleUrl: './create-news.component.scss'
})
export class CreateNewsComponent {
  texts = texts;
  fileName = ''
  pfp: File | null = null;

  news = { title: '', description: '', imageUrl: '', isFeatured: false, creator: 0 , numberFeature :0};

  constructor(private newService: NewService, private authService: AuthService, private router:Router) { }

  onSubmit() {
    const token = localStorage.getItem('token') || ''
    this.news.creator = this.authService.decodeToken( token ).id
    if(this.news.isFeatured === true){
      this.news.numberFeature= 1
    }
    const createNew = new NewsModel(this.news.title,this.news.description,this.pfp!,this.news.numberFeature,Number(this.news.creator))
  
    console.log('News created:', this.news);

    this.newService.createNew(createNew).subscribe((res:any)=>{
      alert(res.status)
      this.router.navigate(['/news']);
      

    })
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
}
