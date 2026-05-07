import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { shareReplay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class ApiCacheService {
  private cache = new Map<string, Observable<any>>();

  getOrLoad<T>(key: string, loader: () => Observable<T>): Observable<T> {
    if (this.cache.has(key)) {
      return this.cache.get(key) as Observable<T>;
    }

    const observable = loader().pipe(
      shareReplay({ bufferSize: 1, refCount: true }),
    );

    this.cache.set(key, observable);
    return observable;
  }

  invalidate(key: string) {
    this.cache.delete(key);
  }

  invalidateAll() {
    this.cache.clear();
  }
}
