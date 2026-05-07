import { HttpClient } from '@angular/common/http';
import { Injectable, signal, WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ApiCacheService } from './api-cache.service';
import { SocketService } from './socket.service';

export interface Esquema {
    id: string;
    nombreVacuna: string;
    dosis: string;
    edadeRecomendado: string;
}

export type CreateEsquemaRequest = Omit<Esquema, 'id'>;

@Injectable({
  providedIn: 'root',
})

export class EsquemaVacuService {
    private readonly apiUrl = 'http://localhost:3000/esquema';
    private readonly cacheKey = 'esquemas';
    public esquemas: WritableSignal<Esquema[]> = signal([]);

    constructor(private http: HttpClient, private cache: ApiCacheService, private socketService: SocketService) {
        // Escuchar eventos en tiempo real para actualizar la lista
        this.socketService.listen('esquemaCreated').subscribe((data: any) => {
            const newEsquema = data as Esquema;
            this.esquemas.update(esquemas => [...esquemas, newEsquema]);
        });

        this.socketService.listen('esquemaUpdated').subscribe((data: any) => {
            const updatedEsquema = data as Esquema;
            this.esquemas.update(esquemas =>
                esquemas.map(esquema => esquema.id === updatedEsquema.id ? updatedEsquema : esquema)
            );
        });

        this.socketService.listen('esquemaDeleted').subscribe((data: any) => {
            const deletedId = data as string;
            this.esquemas.update(esquemas => esquemas.filter(esquema => esquema.id !== deletedId));
        });
    }

    findAll() {
        return this.cache.getOrLoad(this.cacheKey, () =>
            this.http.get<Esquema[]>(this.apiUrl),
        ).pipe(
            tap(esquemas => this.esquemas.set(esquemas))
        );
    }

    search(query: string) {
        const params = query ? `?buscar=${encodeURIComponent(query)}` : '';
        return this.http.get<Esquema[]>(`${this.apiUrl}${params}`);
    }

    create(data: CreateEsquemaRequest) {
        return this.http.post<Esquema>(this.apiUrl, data, {
            withCredentials: true
        }).pipe(
            tap((newEsquema) => {
                this.cache.invalidate(this.cacheKey);
                this.socketService.emit('esquemaCreated', newEsquema);
            }),
        );
    }

    update(id: string, data: CreateEsquemaRequest) {
        return this.http.put<Esquema>(`${this.apiUrl}/${id}`, data, {
            withCredentials: true
        }).pipe(
            tap((updatedEsquema) => {
                this.cache.invalidate(this.cacheKey);
                this.socketService.emit('esquemaUpdated', updatedEsquema);
            }),
        );
    }

    delete(id: string) {
        return this.http.delete<void>(`${this.apiUrl}/${id}`, {
            withCredentials: true
        }).pipe(
            tap(() => {
                this.cache.invalidate(this.cacheKey);
                this.socketService.emit('esquemaDeleted', id);
            }),
        );
    }

}