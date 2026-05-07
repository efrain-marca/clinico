import { Component, OnInit } from '@angular/core';
import { usuario, UsuariosService } from '../services/usuarios.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css',
})
export class UsuariosComponent implements OnInit {
  usuarios: usuario[] = [];
  usuariosBackup: usuario[] = [];
  searchQuery = '';
  loading = false;
  error: string | null = null;

  usuarioId = '';
  nombre = '';
  apellido = '';
  email = '';
  password = '';
  rol = '';

  constructor(private usuarioService: UsuariosService, public authService: AuthService) {}

  ngOnInit(): void {
    this.loadUsuarios();
  }

  // 🔹 Cargar
  loadUsuarios(): void {
    this.loading = true;
    this.error = null;

    this.usuarioService.findAll().subscribe({
      next: (data) => {
        this.usuarios = data;
        this.usuariosBackup = data;
        this.loading = false;
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'Error al cargar usuarios';
        this.loading = false;
      }
    });
  }

  // 🔹 Buscar
  search(): void {
    const term = this.searchQuery.trim().toLowerCase();
    if (!term) {
      this.usuarios = [...this.usuariosBackup];
      return;
    }

    this.usuarios = this.usuariosBackup.filter((item) => {
      const name = item.name.toLowerCase();
      return name.includes(term)
        || item.email.toLowerCase().includes(term)
        || item.rol.toLowerCase().includes(term);
    });
  }

  // 🔹 Crear
  create(): void {
    if (!this.nombre.trim() || !this.apellido.trim() || !this.email.trim() || !this.password.trim() || !this.rol) {
      alert('Todos los campos son obligatorios');
      return;
    }

    this.usuarioService.create({
      name: `${this.nombre.trim()} ${this.apellido.trim()}`,
      email: this.email.trim(),
      password: this.password,
      rol: this.authService.isUser() ? 'user' : this.rol
    }).subscribe({
      next: () => {
        this.loadUsuarios();
        this.resetForm();
        alert('✅ Usuario creado');
      },
      error: (err: any) => {
        console.error(err);
        alert('❌ Error al crear');
      }
    });
  }

  // 🔹 Actualizar
  update(): void {
    if (!this.usuarioId) {
      alert('Seleccione un usuario');
      return;
    }

    if (!this.nombre.trim() || !this.apellido.trim() || !this.email.trim() || !this.rol) {
      alert('Campos obligatorios incompletos');
      return;
    }

    const payload: Partial<{ name: string; email: string; password: string; rol: string }> = {
      name: `${this.nombre.trim()} ${this.apellido.trim()}`,
      email: this.email.trim(),
      rol: this.rol
    };

    if (this.password.trim()) {
      payload.password = this.password;
    }

    this.usuarioService.update(this.usuarioId, payload).subscribe({
      next: () => {
        this.loadUsuarios();
        this.resetForm();
        alert('✅ Usuario actualizado');
      },
      error: (err: any) => {
        console.error(err);
        alert('❌ Error al actualizar');
      }
    });
  }

  // 🔹 Abrir editar
  abrirEditar(item: usuario): void {
    this.usuarioId = item.id;
    const parts = item.name.split(' ');
    this.nombre = parts.shift() ?? '';
    this.apellido = parts.join(' ');
    this.email = item.email;
    this.password = ''; // seguridad
    this.rol = item.rol;
  }

  // 🔹 Eliminar
  eliminarDirecto(id: string): void {
    if (!confirm('¿Eliminar usuario?')) return;

    this.usuarioService.delete(id).subscribe({
      next: () => {
        this.loadUsuarios();
        alert('✅ Eliminado');
      },
      error: (err: any) => {
        console.error(err);
        alert('❌ Error al eliminar');
      }
    });
  }

  // 🔹 Reset
  resetForm(): void {
    this.usuarioId = '';
    this.nombre = '';
    this.apellido = '';
    this.email = '';
    this.password = '';
    this.rol = '';
    this.error = null;
  }
}
