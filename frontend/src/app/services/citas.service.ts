import { HttpClient } from '@angular/common/http';
import { Injectable, signal, WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ApiCacheService } from './api-cache.service';
import { SocketService } from './socket.service';

export interface Citas {
    id: string;
    nombrePaciente: string;
    fechaCita?: Date;
    tipoCita: string;
    estadoCita: string;
}

export type CreateCitasRequest = Omit<Citas, 'id'>;
@Injectable({
  providedIn: 'root',
})

export class CitasService {
    private readonly apiUrl = 'http://localhost:3000/cita';
    private readonly cacheKey = 'citas';
    public citas: WritableSignal<Citas[]> = signal([]);

    constructor(private http: HttpClient, private cache: ApiCacheService,
        private socketService: SocketService) 
    {
        this.socketService.listen('citaCreated').subscribe((data: any) => {
            const newCita = data as Citas;
            this.citas.update(citas => [...citas, newCita]);
        });

        this.socketService.listen('citaUpdated').subscribe((data: any) => {
            const updatedCita = data as Citas;
            this.citas.update(citas =>
                citas.map(cita => cita.id === updatedCita.id ? updatedCita : cita)
            );
        });

        this.socketService.listen('citaDeleted').subscribe((data: any) => {
            const deletedId = data as string;
            this.citas.update(citas => citas.filter(cita => cita.id !== deletedId));
        });
    }

    findAll() {
        return this.cache.getOrLoad(this.cacheKey, () =>
            this.http.get<Citas[]>(this.apiUrl)
        ).pipe(
            tap(citas => this.citas.set(citas))
        );
    }

    search(query: string) {
        const params = query ? `?buscar=${encodeURIComponent(query)}` : '';
        return this.http.get<Citas[]>(`${this.apiUrl}${params}`);
    }

    create(data: CreateCitasRequest): Observable<Citas> {
        return this.http.post<Citas>(this.apiUrl, data, {
            withCredentials: true
        }).pipe(
            tap((newCita) => {
                this.cache.invalidate(this.cacheKey);
                this.socketService.emit('citaCreated', newCita);
            }),
        );
    }

    update(id: string, data: CreateCitasRequest): Observable<Citas> {
        return this.http.put<Citas>(`${this.apiUrl}/${id}`, data, {
            withCredentials: true
        }).pipe(
            tap((updatedCita) => {
                this.cache.invalidate(this.cacheKey);
                this.socketService.emit('citaUpdated', updatedCita);
            }),
        );
    }

    delete(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`, {
            withCredentials: true
        }).pipe(
            tap(() => {
                this.cache.invalidate(this.cacheKey);
                this.socketService.emit('citaDeleted', id);
            }),
        );
    }
}




