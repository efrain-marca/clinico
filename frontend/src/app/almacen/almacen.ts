import { Component, OnInit } from '@angular/core';
import { Almacen, AlmacenService } from '../services/almacen.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-almacen',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './almacen.html',
  styleUrls: ['./almacen.css'],
})
export class AlmacenComponent implements OnInit {

  almacen: Almacen[] = [];
  almacenBackup: Almacen[] = [];
  searchQuery = '';
  loading = false;
  error: string | null = null;

  almacenId = '';
  nombre = '';
  stock = '';
  lote?: number;
  fechaVencimiento = '';

  constructor(
    private almacenService: AlmacenService
  ) {}

  ngOnInit(): void {
    this.loadAlmacen();
  }

  // 🔹 Cargar datos
  loadAlmacen(): void {
    this.loading = true;
    this.error = null;
    this.almacenService.getAll().subscribe({
      next: (data) => {
        this.almacen = data;
        this.almacenBackup = data;
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Error al cargar almacén:', err);
        this.error = 'Error al cargar los productos';
        this.loading = false;
      }
    });
  }

  // 🔹 Buscar
  search(): void {
    const term = this.searchQuery.trim().toLowerCase();
    if (!term) {
      this.almacen = [...this.almacenBackup];
      return;
    }

    this.almacen = this.almacenBackup.filter((item) =>
      item.nombre.toLowerCase().includes(term)
      || item.stock.toLowerCase().includes(term)
      || item.lote.toString().includes(term)
      || (item.fechaVencimiento ? new Date(item.fechaVencimiento).toISOString().slice(0, 10) : '').includes(term)
    );
  }

  // 🔹 Crear
  create(): void {
    this.error = null;

    if (!this.nombre?.trim() || !this.stock?.trim() || !this.lote || !this.fechaVencimiento) {
      this.error = 'Todos los campos son obligatorios';
      alert(this.error);
      return;
    }

    this.almacenService.create({
      nombre: this.nombre.trim(),
      stock: this.stock.trim(),
      lote: this.lote,
      fechaVencimiento: this.fechaVencimiento
    }).subscribe({
      next: () => {
        //this.loadAlmacen();
        this.resetForm();
        alert('✅ Producto creado exitosamente');
      },
      error: (err: any) => {
        console.error('Error al crear:', err);
        this.error = err?.error?.message || 'Error al crear el producto';
        alert('❌ ' + this.error);
      }
    });
  }

  // 🔹 Actualizar
  update(): void {
    this.error = null;

    if (!this.almacenId) {
      this.error = 'Seleccione un registro para editar';
      alert(this.error);
      return;
    }

    if (!this.nombre?.trim() || !this.stock?.trim() || !this.lote || !this.fechaVencimiento) {
      this.error = 'Todos los campos son obligatorios';
      alert(this.error);
      return;
    }

    const id = parseInt(this.almacenId, 10);

    this.almacenService.update(id, {
      nombre: this.nombre.trim(),
      stock: this.stock.trim(),
      lote: this.lote,
      fechaVencimiento: this.fechaVencimiento
    }).subscribe({
      next: () => {
        this.loadAlmacen();
        this.resetForm();
        alert('✅ Producto actualizado exitosamente');
      },
      error: (err: any) => {
        console.error('Error al actualizar:', err);
        this.error = err?.error?.message || 'Error al actualizar el producto';
        alert('❌ ' + this.error);
      }
    });
  }

  // 🔹 Abrir modal editar
  abrirEditar(item: Almacen): void {
    this.almacenId = item.id.toString();
    this.nombre = item.nombre;
    this.stock = item.stock;
    this.lote = item.lote;
    this.fechaVencimiento = this._formatearFecha(item.fechaVencimiento);
  }

  // 🔹 Eliminar directo
  eliminarDirecto(id: number): void {
    if (confirm('¿Está seguro de que desea eliminar este producto?')) {
      this.almacenService.delete(id).subscribe({
        next: () => {
          this.loadAlmacen();
          alert('✅ Producto eliminado exitosamente');
        },
        error: (err: any) => {
          console.error('Error al eliminar:', err);
          this.error = err?.error?.message || 'Error al eliminar el producto';
          alert('❌ ' + this.error);
        }
      });
    }
  }

  // 🔹 Resetear formulario
  resetForm(): void {
    this.almacenId = '';
    this.nombre = '';
    this.stock = '';
    this.lote = undefined;
    this.fechaVencimiento = '';
    this.error = null;
  }

  // 🔹 Formatear fecha para input date
  private _formatearFecha(fecha: any): string {
    if (!fecha) return '';
    try {
      const date = new Date(fecha);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    } catch (e) {
      return '';
    }
  }
}
