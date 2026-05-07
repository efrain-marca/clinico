import { HttpClient } from '@angular/common/http';
import { Injectable, signal, WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ApiCacheService } from './api-cache.service';
import { SocketService } from './socket.service';

export interface Registro {
    id: string;
    nombrePaciente: string;
    apellidosPaciente: string;
    fechaNacimiento?: Date;
    fechaRegistro?: Date;
    proximaCita?: Date;
    fechaAtencion?: Date;
}
export type CreateRegistroRequest = Omit<Registro, 'id'>;
@Injectable({
  providedIn: 'root',
})
export class RegistroVacuService {
    private readonly apiUrl = 'http://localhost:3000/registrovacuna';
    private readonly cacheKey = 'registrovacunas';
    public registrovacunas: WritableSignal<Registro[]> = signal([]);

    constructor(private http: HttpClient, private cache: ApiCacheService, private socketService: SocketService) {
        // Escuchar eventos en tiempo real para actualizar la lista
        this.socketService.listen('registrovacunaCreated').subscribe((data: any) => {
            const newRegistro = data as Registro;
            this.registrovacunas.update(registrovacunas => [...registrovacunas, newRegistro]);
        });

        this.socketService.listen('registrovacunaUpdated').subscribe((data: any) => {
            const updatedRegistro = data as Registro;
            this.registrovacunas.update(registrovacunas =>
                registrovacunas.map(registro => registro.id === updatedRegistro.id ? updatedRegistro : registro)
            );
        });

        this.socketService.listen('registrovacunaDeleted').subscribe((data: any) => {
            const deletedId = data as string;
            this.registrovacunas.update(registrovacunas => registrovacunas.filter(registro => registro.id !== deletedId));
        });
    }

    findAll() {
        return this.cache.getOrLoad(this.cacheKey, () =>
            this.http.get<Registro[]>(this.apiUrl),
        ).pipe(
            tap(registrovacunas => this.registrovacunas.set(registrovacunas))
        );
    }

    search(query: string) {
        const params = query ? `?buscar=${encodeURIComponent(query)}` : '';
        return this.http.get<Registro[]>(`${this.apiUrl}${params}`);
    }

    create(data: CreateRegistroRequest) {
        return this.http.post<Registro>(this.apiUrl, data, {
            withCredentials: true
        }).pipe(
            tap((newRegistro) => {
                this.cache.invalidate(this.cacheKey);
                this.socketService.emit('registrovacunaCreated', newRegistro);
            }),
        );
    }

    update(id: string, data: CreateRegistroRequest) {
        return this.http.put<Registro>(`${this.apiUrl}/${id}`, data, {
            withCredentials: true
        }).pipe(
            tap((updatedRegistro) => {
                this.cache.invalidate(this.cacheKey);
                this.socketService.emit('registrovacunaUpdated', updatedRegistro);
            }),
        );
    }

    delete(id: string) {
        return this.http.delete<void>(`${this.apiUrl}/${id}`, {
            withCredentials: true
        }).pipe(
            tap(() => {
                this.cache.invalidate(this.cacheKey);
                this.socketService.emit('registrovacunaDeleted', id);
            }),
        );
    }

}