import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root',
})
export class SimpsonsService {
  private apiUrl = 'https://thesimpsonsapi.com/api';

  constructor(
    private http: HttpClient,
    private sanitizer: DomSanitizer
  ) { }

  // Obtener todos los personajes
  getCharacters(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/characters`);
  }

  // Obtener personaje por ID
  getCharacterById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/characters/${id}`);
  }

  // Obtener todos los episodios
  getEpisodes(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/episodes`);
  }

  // Obtener episodio por ID
  getEpisodeById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/episodes/${id}`);
  }

  // Obtener todas las locaciones
  getLocations(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/locations`);
  }

  // Obtener locación por ID
  getLocationById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/locations/${id}`);
  }

  // Obtener todas las frases
  getQuotes(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/quotes`);
  }

  // Obtener frase por ID
  getQuoteById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/quotes/${id}`);
  }

  // Obtener URL de imagen desde CDN
  getImageUrl(imagePath: string, size: string = '500'): SafeUrl {
    const cdnUrl = `https://cdn.thesimpsonsapi.com/${size}${imagePath}`;
    return this.sanitizer.bypassSecurityTrustUrl(cdnUrl);
  }
}
