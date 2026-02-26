import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, retry } from 'rxjs';

export interface HttpRequestOptions {
  headers?: HttpHeaders;
  params?: HttpParams | Record<string, string | number | boolean>;
}

@Injectable({ providedIn: 'root' })
export class HttpClientService {
  private readonly http = inject(HttpClient);

  get<T>(url: string, options?: HttpRequestOptions): Observable<T> {
    return this.http.get<T>(url, options);
  }

  post<T>(url: string, body: unknown, options?: HttpRequestOptions): Observable<T> {
    return this.http.post<T>(url, body, options).pipe(retry(2));
  }

  put<T>(url: string, body: unknown, options?: HttpRequestOptions): Observable<T> {
    return this.http.put<T>(url, body, options);
  }

  delete<T>(url: string, options?: HttpRequestOptions): Observable<T> {
    return this.http.delete<T>(url, options);
  }
}
