import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, BehaviorSubject } from "rxjs";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  rol?: string;
  empresaNombre?: string;
  empresaTelefono?: string;
  empresaDireccion?: string;
}

export interface RegisterResponse {
  access_token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

@Injectable ({
    providedIn: 'root'
})
export class AuthService{
    private readonly apiUrl = 'http://localhost:3000/auth';
    private currentUserSubject = new BehaviorSubject<any>(null);
    public currentUser$ = this.currentUserSubject.asObservable();

    constructor(private http: HttpClient) {
        // Cargar usuario desde localStorage si existe (solo en navegador)
        if (typeof window !== 'undefined' && window.localStorage) {
            const user = localStorage.getItem('currentUser');
            if (user) {
                this.currentUserSubject.next(JSON.parse(user));
            }
        }
    }

    login(data: LoginRequest): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(`${this.apiUrl}/login`, data,{
            withCredentials: true
        });
    }

    register(data: RegisterRequest): Observable<RegisterResponse> {
        return this.http.post<RegisterResponse>(`${this.apiUrl}/register`, data, {
            withCredentials: true,
        });
    }

    setCurrentUser(user: any) {
        if (typeof window !== 'undefined' && window.localStorage) {
            localStorage.setItem('currentUser', JSON.stringify(user));
        }
        this.currentUserSubject.next(user);
    }

    getCurrentUser() {
        return this.currentUserSubject.value;
    }

    logout() {
        if (typeof window !== 'undefined' && window.localStorage) {
            localStorage.removeItem('currentUser');
        }
        this.currentUserSubject.next(null);
        return this.http.post(`${this.apiUrl}/logout`, {}, { withCredentials: true });
    }

    isAdmin(): boolean {
        const user = this.getCurrentUser();
        return user && user.role === 'admin';
    }

    isMedico(): boolean {
        const user = this.getCurrentUser();
        return user && user.role === 'medico';
    }

    isUser(): boolean {
        const user = this.getCurrentUser();
        return user && user.role === 'user';
    }
  }
