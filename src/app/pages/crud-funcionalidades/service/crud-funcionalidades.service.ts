import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Cliente, Sistemas } from 'src/app/shared/models/sistemas';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CrudFuncionalidadesService {

  private readonly URL = `${environment.apiUrl}/sistemas`

  constructor(private readonly http: HttpClient) { }

  getSistemas(): Observable<Sistemas[]> {
    return this.http.get<Sistemas[]>(this.URL);
  }

  findClientsBySystem(sistema: string): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.URL + "/" + sistema);
  }

}
