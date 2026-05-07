import { Component, OnInit } from '@angular/core';
import { Registro, RegistroVacuService } from '../services/registroVacu.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registro-vac',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registro-vac.html',
  styleUrl: './registro-vac.css',
})
export class RegistroVacComponent implements OnInit{
  registros: Registro[] = [];
  registrosBackup: Registro[] = [];
  searchQuery = '';
  loading = false;
  error: string | null = null;

  registroId = '';
  nombrePaciente = '';
  apellidosPaciente = '';

  fechaNacimiento = '';
  fechaRegistro = '';
  proximaCita = '';
  fechaAtencion = '';

  constructor(private registroService: RegistroVacuService) {}

  ngOnInit(): void {
    this.loadRegistros();
  }

  // 🔹 Cargar
  loadRegistros(): void {
    this.loading = true;
    this.error = null;

    this.registroService.findAll().subscribe({
      next: (data) => {
        this.registros = data;
        this.registrosBackup = data;
        this.loading = false;
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'Error al cargar registros';
        this.loading = false;
      }
    });
  }

  // 🔹 Buscar
  search(): void {
    const term = this.searchQuery.trim().toLowerCase();
    if (!term) {
      this.registros = [...this.registrosBackup];
      return;
    }

    this.registros = this.registrosBackup.filter((item) =>
      item.nombrePaciente.toLowerCase().includes(term)
      || item.apellidosPaciente.toLowerCase().includes(term)
      || (item.fechaRegistro ? new Date(item.fechaRegistro).toISOString().slice(0, 10) : '').includes(term)
      || (item.proximaCita ? new Date(item.proximaCita).toISOString().slice(0, 10) : '').includes(term)
      || (item.fechaAtencion ? new Date(item.fechaAtencion).toISOString().slice(0, 10) : '').includes(term)
    );
  }

  // 🔹 Crear
  create(): void {
    if (!this.nombrePaciente.trim() || !this.apellidosPaciente.trim()) {
      alert('Nombre y apellidos son obligatorios');
      return;
    }

    this.registroService.create({
      nombrePaciente: this.nombrePaciente.trim(),
      apellidosPaciente: this.apellidosPaciente.trim(),
      fechaNacimiento: this.toDate(this.fechaNacimiento),
      fechaRegistro: this.toDate(this.fechaRegistro),
      proximaCita: this.toDate(this.proximaCita),
      fechaAtencion: this.toDate(this.fechaAtencion),
    }).subscribe({
      next: () => {
        this.loadRegistros();
        this.resetForm();
        alert('✅ Registro creado');
      },
      error: (err: any) => {
        console.error(err);
        alert('❌ Error al crear');
      }
    });
  }

  // 🔹 Actualizar
  update(): void {
    if (!this.registroId) {
      alert('Seleccione un registro');
      return;
    }

    this.registroService.update(this.registroId, {
      nombrePaciente: this.nombrePaciente.trim(),
      apellidosPaciente: this.apellidosPaciente.trim(),
      fechaNacimiento: this.toDate(this.fechaNacimiento),
      fechaRegistro: this.toDate(this.fechaRegistro),
      proximaCita: this.toDate(this.proximaCita),
      fechaAtencion: this.toDate(this.fechaAtencion),
    }).subscribe({
      next: () => {
        this.loadRegistros();
        this.resetForm();
        alert('✅ Registro actualizado');
      },
      error: (err: any) => {
        console.error(err);
        alert('❌ Error al actualizar');
      }
    });
  }

  // 🔹 Abrir editar
  abrirEditar(item: Registro): void {
    this.registroId = item.id;
    this.nombrePaciente = item.nombrePaciente;
    this.apellidosPaciente = item.apellidosPaciente;

    this.fechaNacimiento = this.formatDate(item.fechaNacimiento);
    this.fechaRegistro = this.formatDate(item.fechaRegistro);
    this.proximaCita = this.formatDate(item.proximaCita);
    this.fechaAtencion = this.formatDate(item.fechaAtencion);
  }

  // 🔹 Eliminar
  eliminarDirecto(id: string): void {
    if (!confirm('¿Eliminar registro?')) return;

    this.registroService.delete(id).subscribe({
      next: () => {
        this.loadRegistros();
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
    this.registroId = '';
    this.nombrePaciente = '';
    this.apellidosPaciente = '';
    this.fechaNacimiento = '';
    this.fechaRegistro = '';
    this.proximaCita = '';
    this.fechaAtencion = '';
    this.error = null;
  }

  // 🔹 Helpers
  private toDate(value: string): Date | undefined {
    return value ? new Date(value) : undefined;
  }

  private formatDate(fecha: any): string {
    if (!fecha) return '';
    const d = new Date(fecha);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }
}
