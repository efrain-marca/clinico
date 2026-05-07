import { HttpClient } from '@angular/common/http';
import { Injectable, signal, WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ApiCacheService } from './api-cache.service';
import { SocketService } from './socket.service';

export interface usuario {
    id: string;
    name: string;
    email: string;
    password: string;
    rol: string;
}

export type CreateUsuarioRequest = Omit<usuario, 'id'>;
export type UpdateUsuarioRequest = Partial<Omit<usuario, 'id'>>;

@Injectable({
  providedIn: 'root',
})

export class UsuariosService {
    private readonly listUrl = 'http://localhost:3000/auth/usuarios';
    private readonly usersUrl = 'http://localhost:3000/users';
    private readonly cacheKey = 'usuarios';
    public usuarios: WritableSignal<usuario[]> = signal([]);

    constructor(private http: HttpClient, private cache: ApiCacheService, private socketService: SocketService) {
        // Escuchar eventos en tiempo real para actualizar la lista
        this.socketService.listen('usuarioCreated').subscribe((data: any) => {
            const newUsuario = data as usuario;
            this.usuarios.update(usuarios => [...usuarios, newUsuario]);
        });

        this.socketService.listen('usuarioUpdated').subscribe((data: any) => {
            const updatedUsuario = data as usuario;
            this.usuarios.update(usuarios =>
                usuarios.map(usuario => usuario.id === updatedUsuario.id ? updatedUsuario : usuario)
            );
        });

        this.socketService.listen('usuarioDeleted').subscribe((data: any) => {
            const deletedId = data as string;
            this.usuarios.update(usuarios => usuarios.filter(usuario => usuario.id !== deletedId));
        });
    }

    findAll() {
        return this.cache.getOrLoad(this.cacheKey, () =>
            this.http.get<usuario[]>(this.listUrl, { withCredentials: true }),
        ).pipe(
            tap(usuarios => this.usuarios.set(usuarios))
        );
    }

    search(query: string) {
        const params = query ? `?buscar=${encodeURIComponent(query)}` : '';
        return this.http.get<usuario[]>(`${this.listUrl}${params}`, { withCredentials: true });
    }

    create(data: CreateUsuarioRequest) {
        return this.http.post<usuario>(this.usersUrl, data, {
            withCredentials: true
        }).pipe(
            tap((newUsuario) => {
                this.cache.invalidate(this.cacheKey);
                this.socketService.emit('usuarioCreated', newUsuario);
            }),
        );
    }

    update(id: string, data: UpdateUsuarioRequest) {
        return this.http.patch<usuario>(`${this.usersUrl}/${id}`, data, {
            withCredentials: true
        }).pipe(
            tap((updatedUsuario) => {
                this.cache.invalidate(this.cacheKey);
                this.socketService.emit('usuarioUpdated', updatedUsuario);
            }),
        );
    }

    delete(id: string) {
        return this.http.delete<void>(`${this.usersUrl}/${id}`, {
            withCredentials: true
        }).pipe(
            tap(() => {
                this.cache.invalidate(this.cacheKey);
                this.socketService.emit('usuarioDeleted', id);
            }),
        );
    }

}