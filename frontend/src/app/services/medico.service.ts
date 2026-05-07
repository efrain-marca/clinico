import { HttpClient } from '@angular/common/http';
import { Injectable, signal, WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ApiCacheService } from './api-cache.service';
import { SocketService } from './socket.service';

export interface Medico {
    id: string;
    nombre: string;
    apellido: string;
    especialidad: string;
    email: string;
    password: string;
    rol: string;
}

export type CreateMedicoRequest = Omit<Medico, 'id'>;
@Injectable({
  providedIn: 'root',
})
export class MedicoService {
    private readonly apiUrl = 'http://localhost:3000/medico';
    private readonly cacheKey = 'medicos';
    public medicos: WritableSignal<Medico[]> = signal([]);

    constructor(private http: HttpClient, private cache: ApiCacheService, private socketService: SocketService) {
        // Escuchar eventos en tiempo real para actualizar la lista
        this.socketService.listen('medicoCreated').subscribe((data: any) => {
            const newMedico = data as Medico;
            this.medicos.update(medicos => [...medicos, newMedico]);
        });

        this.socketService.listen('medicoUpdated').subscribe((data: any) => {
            const updatedMedico = data as Medico;
            this.medicos.update(medicos =>
                medicos.map(medico => medico.id === updatedMedico.id ? updatedMedico : medico)
            );
        });

        this.socketService.listen('medicoDeleted').subscribe((data: any) => {
            const deletedId = data as string;
            this.medicos.update(medicos => medicos.filter(medico => medico.id !== deletedId));
        });
    }

    findAll() {
        return this.cache.getOrLoad(this.cacheKey, () =>
            this.http.get<Medico[]>(this.apiUrl),
        ).pipe(
            tap(medicos => this.medicos.set(medicos))
        );
    }

    search(query: string) {
        const params = query ? `?buscar=${encodeURIComponent(query)}` : '';
        return this.http.get<Medico[]>(`${this.apiUrl}${params}`);
    }

    create(data: CreateMedicoRequest) {
        return this.http.post<Medico>(this.apiUrl, data, {
            withCredentials: true
        }).pipe(
            tap((newMedico) => {
                this.cache.invalidate(this.cacheKey);
                this.socketService.emit('medicoCreated', newMedico);
            }),
        );
    }

    update(id: string, data: CreateMedicoRequest) {
        return this.http.put<Medico>(`${this.apiUrl}/${id}`, data, {
            withCredentials: true
        }).pipe(
            tap((updatedMedico) => {
                this.cache.invalidate(this.cacheKey);
                this.socketService.emit('medicoUpdated', updatedMedico);
            }),
        );
    }

    delete(id: string) {
        return this.http.delete<void>(`${this.apiUrl}/${id}`, {
            withCredentials: true
        }).pipe(
            tap(() => {
                this.cache.invalidate(this.cacheKey);
                this.socketService.emit('medicoDeleted', id);
            }),
        );
    }

}