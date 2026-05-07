import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email: string = '';
  password: string = '';
  message: string = '';

  constructor(private authService: AuthService, private router: Router)
 {}

  onSubmit(){
    this.message = '';

    this.authService.login({email: this.email, password: this.password}).subscribe({
      next: (response) => {
        console.log('Login correcto:', response);
        // Guardar usuario en AuthService
        this.authService.setCurrentUser(response.user);
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        this.message = 'Usuario o contraseña incorrectos';
      }
    });

  }

}