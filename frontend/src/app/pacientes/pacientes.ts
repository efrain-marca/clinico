import { Component, OnInit } from '@angular/core';
import { Paciente, PacienteService } from '../services/paciente.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-pacientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pacientes.html',
  styleUrl: './pacientes.css',
})
export class PacientesComponent implements OnInit{
  pacientes: Paciente[] = [];
  pacientesBackup: Paciente[] = [];
  searchQuery = '';
  loading = false;
  error: string | null = null;

  pacienteId = '';
  nombre = '';
  apellidos = '';
  fechaNacimiento = '';
  email = '';
  password = '';

  constructor(private pacienteService: PacienteService, public authService: AuthService) {}

  ngOnInit(): void {
    this.loadPacientes();
  }

  // 🔹 Cargar
  loadPacientes(): void {
    this.loading = true;
    this.error = null;

    this.pacienteService.findAll().subscribe({
      next: (data) => {
        this.pacientes = data;
        this.pacientesBackup = data;
        this.loading = false;
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'Error al cargar pacientes';
        this.loading = false;
      }
    });
  }

  // 🔹 Buscar
  search(): void {
    const term = this.searchQuery.trim().toLowerCase();
    if (!term) {
      this.pacientes = [...this.pacientesBackup];
      return;
    }

    this.pacientes = this.pacientesBackup.filter((item) =>
      item.nombre.toLowerCase().includes(term)
      || item.apellidos.toLowerCase().includes(term)
      || (item.email || '').toLowerCase().includes(term)
      || (item.fechaNacimiento ? new Date(item.fechaNacimiento).toISOString().slice(0, 10) : '').includes(term)
    );
  }

  // 🔹 Crear
  create(): void {
    if (!this.nombre.trim() || !this.apellidos.trim() || !this.email.trim() || !this.password.trim()) {
      alert('Todos los campos son obligatorios');
      return;
    }

    this.pacienteService.create({
      nombre: this.nombre.trim(),
      apellidos: this.apellidos.trim(),
      fechaNacimiento: this.fechaNacimiento ? new Date(this.fechaNacimiento) : undefined,
      email: this.email.trim(),
      password: this.password
    }).subscribe({
      next: () => {
        this.loadPacientes();
        this.resetForm();
        alert('✅ Paciente creado');
      },
      error: (err: any) => {
        console.error(err);
        alert('❌ Error al crear');
      }
    });
  }

  // 🔹 Actualizar
  update(): void {
    if (!this.pacienteId) {
      alert('Seleccione un paciente');
      return;
    }

    if (!this.nombre.trim() || !this.apellidos.trim() || !this.email.trim()) {
      alert('Campos obligatorios incompletos');
      return;
    }

    this.pacienteService.update(this.pacienteId, {
      nombre: this.nombre.trim(),
      apellidos: this.apellidos.trim(),
      fechaNacimiento: this.fechaNacimiento ? new Date(this.fechaNacimiento) : undefined,
      email: this.email.trim(),
      password: this.password
    }).subscribe({
      next: () => {
        this.loadPacientes();
        this.resetForm();
        alert('✅ Paciente actualizado');
      },
      error: (err: any) => {
        console.error(err);
        alert('❌ Error al actualizar');
      }
    });
  }

  // 🔹 Abrir editar
  abrirEditar(item: Paciente): void {
    this.pacienteId = item.id;
    this.nombre = item.nombre;
    this.apellidos = item.apellidos;
    this.email = item.email;
    this.password = '';
    this.fechaNacimiento = this.formatearFecha(item.fechaNacimiento);
  }

  // 🔹 Eliminar
  eliminarDirecto(id: string): void {
    if (!confirm('¿Eliminar paciente?')) return;

    this.pacienteService.delete(id).subscribe({
      next: () => {
        this.loadPacientes();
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
    this.pacienteId = '';
    this.nombre = '';
    this.apellidos = '';
    this.fechaNacimiento = '';
    this.email = '';
    this.password = '';
    this.error = null;
  }

  // 🔹 Formatear fecha
  private formatearFecha(fecha: any): string {
    if (!fecha) return '';

    try {
      const d = new Date(fecha);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    } catch {
      return '';
    }
  }
}
