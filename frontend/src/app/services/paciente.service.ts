import { HttpClient } from '@angular/common/http';
import { Injectable, signal, WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ApiCacheService } from './api-cache.service';
import { SocketService } from './socket.service';

export interface Paciente {
    id: string;
    nombre: string;
    apellidos: string;
    fechaNacimiento?: Date;
    email: string;
    password: string;
}

export type CreatePacienteRequest = Omit<Paciente, 'id'>;
@Injectable({
  providedIn: 'root',
})
export class PacienteService {
    private readonly apiUrl = 'http://localhost:3000/paciente';
    private readonly cacheKey = 'pacientes';
    public pacientes: WritableSignal<Paciente[]> = signal([]);

    constructor(private http: HttpClient, private cache: ApiCacheService, private socketService: SocketService) {
        // Escuchar eventos en tiempo real para actualizar la lista
        this.socketService.listen('pacienteCreated').subscribe((data: any) => {
            const newPaciente = data as Paciente;
            this.pacientes.update(pacientes => [...pacientes, newPaciente]);
        });

        this.socketService.listen('pacienteUpdated').subscribe((data: any) => {
            const updatedPaciente = data as Paciente;
            this.pacientes.update(pacientes =>
                pacientes.map(paciente => paciente.id === updatedPaciente.id ? updatedPaciente : paciente)
            );
        });

        this.socketService.listen('pacienteDeleted').subscribe((data: any) => {
            const deletedId = data as string;
            this.pacientes.update(pacientes => pacientes.filter(paciente => paciente.id !== deletedId));
        });
    }

    findAll() {
        return this.cache.getOrLoad(this.cacheKey, () =>
            this.http.get<Paciente[]>(this.apiUrl),
        ).pipe(
            tap(pacientes => this.pacientes.set(pacientes))
        );
    }

    search(query: string) {
        const params = query ? `?buscar=${encodeURIComponent(query)}` : '';
        return this.http.get<Paciente[]>(`${this.apiUrl}${params}`);
    }

    create(data: CreatePacienteRequest) {
        return this.http.post<Paciente>(this.apiUrl, data, {
            withCredentials: true
        }).pipe(
            tap((newPaciente) => {
                this.cache.invalidate(this.cacheKey);
                this.socketService.emit('pacienteCreated', newPaciente);
            }),
        );
    }

    update(id: string, data: CreatePacienteRequest) {
        return this.http.put<Paciente>(`${this.apiUrl}/${id}`, data, {
            withCredentials: true
        }).pipe(
            tap((updatedPaciente) => {
                this.cache.invalidate(this.cacheKey);
                this.socketService.emit('pacienteUpdated', updatedPaciente);
            }),
        );
    }

    delete(id: string) {
        return this.http.delete<void>(`${this.apiUrl}/${id}`, {
            withCredentials: true
        }).pipe(
            tap(() => {
                this.cache.invalidate(this.cacheKey);
                this.socketService.emit('pacienteDeleted', id);
            }),
        );
    }

}