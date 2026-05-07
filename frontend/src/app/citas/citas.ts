import { Component, OnInit } from '@angular/core';
import { Citas, CitasService } from '../services/citas.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-citas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './citas.html',
  styleUrl: './citas.css',
})
export class CitasComponent implements OnInit {
  citas: Citas[] = [];
  citasBackup: Citas[] = [];
  searchQuery = '';
  loading = false;
  error: string | null = null;

  citaId = '';
  nombrePaciente = '';
  fechaCita = '';
  tipoCita = '';
  estadoCita = '';

  constructor(private citasService: CitasService, public authService: AuthService) {}

  ngOnInit(): void {
    this.loadCitas();
  }

  // 🔹 Cargar datos
  loadCitas(): void {
    this.loading = true;
    this.error = null;

    this.citasService.findAll().subscribe({
      next: (data) => {
        this.citas = data;
        this.citasBackup = data;
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Error al cargar citas:', err);
        this.error = 'Error al cargar las citas';
        this.loading = false;
      }
    });
  }

  // 🔹 Buscar
  search(): void {
    const term = this.searchQuery.trim().toLowerCase();
    if (!term) {
      this.citas = [...this.citasBackup];
      return;
    }

    this.citas = this.citasBackup.filter((item) =>
      item.nombrePaciente.toLowerCase().includes(term)
      || item.tipoCita.toLowerCase().includes(term)
      || item.estadoCita.toLowerCase().includes(term)
      || item.id.toLowerCase().includes(term)
    );
  }

  // 🔹 Crear
  create(): void {
    this.error = null;

    if (!this.nombrePaciente.trim() || !this.fechaCita || !this.tipoCita || !this.estadoCita) {
      this.error = 'Todos los campos son obligatorios';
      alert(this.error);
      return;
    }

    this.citasService.create({
      nombrePaciente: this.nombrePaciente.trim(),
      fechaCita: new Date(this.fechaCita),
      tipoCita: this.tipoCita,
      estadoCita: this.estadoCita
    }).subscribe({
      next: () => {
        this.loadCitas();
        this.resetForm();
        alert('✅ Cita creada correctamente');
      },
      error: (err: any) => {
        console.error('Error al crear:', err);
        this.error = err?.error?.message || 'Error al crear la cita';
        alert('❌ ' + this.error);
      }
    });
  }

  // 🔹 Actualizar
  update(): void {
    this.error = null;

    if (!this.citaId) {
      alert('Seleccione una cita');
      return;
    }

    if (!this.nombrePaciente.trim() || !this.fechaCita || !this.tipoCita || !this.estadoCita) {
      this.error = 'Todos los campos son obligatorios';
      alert(this.error);
      return;
    }

    this.citasService.update(this.citaId, {
      nombrePaciente: this.nombrePaciente.trim(),
      fechaCita: new Date(this.fechaCita),
      tipoCita: this.tipoCita,
      estadoCita: this.estadoCita
    }).subscribe({
      next: () => {
        this.loadCitas();
        this.resetForm();
        alert('✅ Cita actualizada');
      },
      error: (err: any) => {
        console.error('Error al actualizar:', err);
        this.error = err?.error?.message || 'Error al actualizar';
        alert('❌ ' + this.error);
      }
    });
  }

  // 🔹 Abrir editar (para modal)
  abrirEditar(item: Citas): void {
    this.citaId = item.id;
    this.nombrePaciente = item.nombrePaciente;
    this.tipoCita = item.tipoCita;
    this.estadoCita = item.estadoCita;
    this.fechaCita = this.formatearFecha(item.fechaCita);
  }

  // 🔹 Eliminar
  eliminarDirecto(id: string): void {
    if (!confirm('¿Eliminar esta cita?')) return;

    this.citasService.delete(id).subscribe({
      next: () => {
        this.loadCitas();
        alert('✅ Cita eliminada');
      },
      error: (err: any) => {
        console.error('Error al eliminar:', err);
        this.error = err?.error?.message || 'Error al eliminar';
        alert('❌ ' + this.error);
      }
    });
  }

  // 🔹 Resetear
  resetForm(): void {
    this.citaId = '';
    this.nombrePaciente = '';
    this.fechaCita = '';
    this.tipoCita = '';
    this.estadoCita = '';
    this.error = null;
  }

  // 🔹 Formatear fecha
  private formatearFecha(fecha: any): string {
    if (!fecha) return '';

    try {
      const date = new Date(fecha);
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, '0');
      const d = String(date.getDate()).padStart(2, '0');

      return `${y}-${m}-${d}`;
    } catch {
      return '';
    }
  }
}
