import { HttpClient } from '@angular/common/http';
import { Injectable, signal, WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ApiCacheService } from './api-cache.service';
import { SocketService } from './socket.service';

export interface Almacen {
  id: number;
  nombre: string;
  stock: string;
  lote: number;
  fechaVencimiento?: Date | string;
}

export interface AlmacenCreate {
  nombre: string;
  stock: string;
  lote: number;
  fechaVencimiento?: Date | string;
}

@Injectable({
  providedIn: 'root'
})
export class AlmacenService {
  private readonly apiUrl = 'http://localhost:3000/almacen';
  private readonly cacheKey = 'almacen';
  public almacenes: WritableSignal<Almacen[]> = signal([]);

  constructor(private http: HttpClient, private cache: ApiCacheService, private socketService: SocketService) {
    // Escuchar eventos en tiempo real para actualizar la lista
    this.socketService.listen('almacenCreated').subscribe((data: any) => {
      const newAlmacen = data as Almacen;
      this.almacenes.update(almacenes => [...almacenes, newAlmacen]);
    });

    this.socketService.listen('almacenUpdated').subscribe((data: any) => {
      const updatedAlmacen = data as Almacen;
      this.almacenes.update(almacenes =>
        almacenes.map(almacen => almacen.id === updatedAlmacen.id ? updatedAlmacen : almacen)
      );
    });

    this.socketService.listen('almacenDeleted').subscribe((data: any) => {
      const deletedId = data as number;
      this.almacenes.update(almacenes => almacenes.filter(almacen => almacen.id !== deletedId));
    });
  }

  create(data: AlmacenCreate): Observable<Almacen> {
    return this.http.post<Almacen>(this.apiUrl, data,{ 
        withCredentials: true
    }).pipe(
      tap((newAlmacen) => {
        this.cache.invalidate(this.cacheKey);
        this.socketService.emit('almacenCreated', newAlmacen);
      }),
    );
  }

  getAll(): Observable<Almacen[]> {
    return this.cache.getOrLoad(this.cacheKey, () =>
      this.http.get<Almacen[]>(this.apiUrl),
    ).pipe(
      tap(almacenes => this.almacenes.set(almacenes))
    );
  }

  search(query: string): Observable<Almacen[]> {
    const params = query ? `?buscar=${encodeURIComponent(query)}` : '';
    return this.http.get<Almacen[]>(`${this.apiUrl}${params}`);
  }

  update(id: number, data: AlmacenCreate): Observable<Almacen> {
    return this.http.put<Almacen>(`${this.apiUrl}/${id}`, data,{ 
        withCredentials: true
    }).pipe(
      tap((updatedAlmacen) => {
        this.cache.invalidate(this.cacheKey);
        this.socketService.emit('almacenUpdated', updatedAlmacen);
      }),
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`,{
        withCredentials: true
    }).pipe(
      tap(() => {
        this.cache.invalidate(this.cacheKey);
        this.socketService.emit('almacenDeleted', id);
      }),
    );
  }
}
