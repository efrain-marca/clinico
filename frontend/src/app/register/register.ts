import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  name: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  message: string = '';
  loading: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    this.message = '';
    this.loading = true;

    // Validaciones básicas
    if (!this.name.trim() || !this.email.trim() || !this.password || !this.confirmPassword) {
      this.message = 'Todos los campos son obligatorios';
      this.loading = false;
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.message = 'Las contraseñas no coinciden';
      this.loading = false;
      return;
    }

    if (this.password.length < 6) {
      this.message = 'La contraseña debe tener al menos 6 caracteres';
      this.loading = false;
      return;
    }

    // Registrar usuario (siempre como 'user')
    this.authService.register({
      name: this.name.trim(),
      email: this.email.trim(),
      password: this.password
      // No enviamos 'rol' para que el backend asigne 'user' por defecto
    }).subscribe({
      next: (response) => {
        console.log('Registro exitoso:', response);
        this.message = '✅ Registro exitoso. Ahora puedes iniciar sesión.';
        this.loading = false;
        // Redirigir al login después de 2 segundos
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (error) => {
        console.error('Error en registro:', error);
        this.message = error.error?.message || '❌ Error en el registro';
        this.loading = false;
      }
    });
  }
}
