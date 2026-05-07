import { Component, OnInit } from '@angular/core';
import { Esquema, EsquemaVacuService } from '../services/esquemaVacu.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-esquema-vacu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './esquema-vacu.html',
  styleUrl: './esquema-vacu.css',
})
export class EsquemaVacuComponent implements OnInit {

  esquemas: Esquema[] = [];
  esquemasBackup: Esquema[] = [];
  searchQuery = '';
  loading = false;
  error: string | null = null;

  esquemaId = '';
  nombreVacuna = '';
  dosis = '';
  edadeRecomendado = '';

  constructor(private esquemaService: EsquemaVacuService, public authService: AuthService) {}

  ngOnInit(): void {
    this.loadEsquemas();
  }

  // 🔹 Cargar
  loadEsquemas(): void {
    this.loading = true;
    this.error = null;

    this.esquemaService.findAll().subscribe({
      next: (data) => {
        this.esquemas = data;
        this.esquemasBackup = data;
        this.loading = false;
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'Error al cargar esquemas';
        this.loading = false;
      }
    });
  }

  // 🔹 Buscar
  search(): void {
    const term = this.searchQuery.trim().toLowerCase();
    if (!term) {
      this.esquemas = [...this.esquemasBackup];
      return;
    }

    this.esquemas = this.esquemasBackup.filter((item) =>
      item.nombreVacuna.toLowerCase().includes(term)
      || item.dosis.toLowerCase().includes(term)
      || item.edadeRecomendado.toLowerCase().includes(term)
      || item.id.toLowerCase().includes(term)
    );
  }

  // 🔹 Crear
  create(): void {
    this.error = null;

    if (!this.nombreVacuna.trim() || !this.dosis.trim() || !this.edadeRecomendado.trim()) {
      alert('Todos los campos son obligatorios');
      return;
    }

    this.esquemaService.create({
      nombreVacuna: this.nombreVacuna.trim(),
      dosis: this.dosis.trim(),
      edadeRecomendado: this.edadeRecomendado.trim()
    }).subscribe({
      next: () => {
        this.loadEsquemas();
        this.resetForm();
        alert('✅ Esquema creado');
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'Error al crear esquema';
        alert('❌ Error al crear');
      }
    });
  }

  // 🔹 Actualizar
  update(): void {
    if (!this.esquemaId) {
      alert('Seleccione un registro');
      return;
    }

    if (!this.nombreVacuna.trim() || !this.dosis.trim() || !this.edadeRecomendado.trim()) {
      alert('Todos los campos son obligatorios');
      return;
    }

    this.esquemaService.update(this.esquemaId, {
      nombreVacuna: this.nombreVacuna.trim(),
      dosis: this.dosis.trim(),
      edadeRecomendado: this.edadeRecomendado.trim()
    }).subscribe({
      next: () => {
        this.loadEsquemas();
        this.resetForm();
        alert('✅ Esquema actualizado');
      },
      error: (err: any) => {
        console.error(err);
        alert('❌ Error al actualizar');
      }
    });
  }

  // 🔹 Abrir editar
  abrirEditar(item: Esquema): void {
    this.esquemaId = item.id;
    this.nombreVacuna = item.nombreVacuna;
    this.dosis = item.dosis;
    this.edadeRecomendado = item.edadeRecomendado;
  }

  // 🔹 Eliminar
  eliminarDirecto(id: string): void {
    if (!confirm('¿Eliminar este esquema?')) return;

    this.esquemaService.delete(id).subscribe({
      next: () => {
        this.loadEsquemas();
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
    this.esquemaId = '';
    this.nombreVacuna = '';
    this.dosis = '';
    this.edadeRecomendado = '';
    this.error = null;
  }
}
