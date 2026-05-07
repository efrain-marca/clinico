import { Component, OnInit } from '@angular/core';
import { Medico, MedicoService } from '../services/medico.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-medicos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './medicos.html',
  styleUrl: './medicos.css',
})
export class MedicosComponentComponent implements OnInit{
  medicos: Medico[] = [];
  medicosBackup: Medico[] = [];
  searchQuery = '';
  loading = false;
  error: string | null = null;

  medicoId = '';
  nombre = '';
  apellido = '';
  especialidad = '';
  email = '';
  password = '';
  rol = '';

  constructor(private medicoService: MedicoService) {}

  ngOnInit(): void {
    this.loadMedicos();
  }

  // 🔹 Cargar
  loadMedicos(): void {
    this.loading = true;
    this.error = null;

    this.medicoService.findAll().subscribe({
      next: (data) => {
        this.medicos = data;
        this.medicosBackup = data;
        this.loading = false;
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'Error al cargar médicos';
        this.loading = false;
      }
    });
  }

  // 🔹 Buscar
  search(): void {
    const term = this.searchQuery.trim().toLowerCase();
    if (!term) {
      this.medicos = [...this.medicosBackup];
      return;
    }

    this.medicos = this.medicosBackup.filter((item) =>
      item.nombre.toLowerCase().includes(term)
      || item.apellido.toLowerCase().includes(term)
      || item.especialidad.toLowerCase().includes(term)
      || item.email.toLowerCase().includes(term)
      || item.rol.toLowerCase().includes(term)
    );
  }

  // 🔹 Crear
  create(): void {
    this.error = null;

    if (!this.nombre.trim() || !this.apellido.trim() || !this.especialidad.trim()
        || !this.email.trim() || !this.password.trim() || !this.rol) {
      alert('Todos los campos son obligatorios');
      return;
    }

    this.medicoService.create({
      nombre: this.nombre.trim(),
      apellido: this.apellido.trim(),
      especialidad: this.especialidad.trim(),
      email: this.email.trim(),
      password: this.password,
      rol: this.rol
    }).subscribe({
      next: () => {
        this.loadMedicos();
        this.resetForm();
        alert('✅ Médico creado');
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'Error al crear médico';
        alert('❌ Error al crear');
      }
    });
  }

  // 🔹 Actualizar
  update(): void {
    if (!this.medicoId) {
      alert('Seleccione un médico');
      return;
    }

    if (!this.nombre.trim() || !this.apellido.trim() || !this.especialidad.trim()
        || !this.email.trim() || !this.rol) {
      alert('Campos obligatorios incompletos');
      return;
    }

    this.medicoService.update(this.medicoId, {
      nombre: this.nombre.trim(),
      apellido: this.apellido.trim(),
      especialidad: this.especialidad.trim(),
      email: this.email.trim(),
      password: this.password,
      rol: this.rol
    }).subscribe({
      next: () => {
        this.loadMedicos();
        this.resetForm();
        alert('✅ Médico actualizado');
      },
      error: (err: any) => {
        console.error(err);
        alert('❌ Error al actualizar');
      }
    });
  }

  // 🔹 Abrir editar
  abrirEditar(item: Medico): void {
    this.medicoId = item.id;
    this.nombre = item.nombre;
    this.apellido = item.apellido;
    this.especialidad = item.especialidad;
    this.email = item.email;
    this.password = ''; // por seguridad
    this.rol = item.rol;
  }

  // 🔹 Eliminar
  eliminarDirecto(id: string): void {
    if (!confirm('¿Eliminar este médico?')) return;

    this.medicoService.delete(id).subscribe({
      next: () => {
        this.loadMedicos();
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
    this.medicoId = '';
    this.nombre = '';
    this.apellido = '';
    this.especialidad = '';
    this.email = '';
    this.password = '';
    this.rol = '';
    this.error = null;
  }
}
