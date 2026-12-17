import { Injectable, Service } from '@angular/core';
import { delay, Observable } from 'rxjs';
import { Servicio } from '../model/servicio';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ServicioService {

    private _urlBase = "data/servicios.json";
    
    constructor(private _http: HttpClient){}

    findAll(): Observable<Servicio[]>{
        
        return this._http.get<Servicio[]>(this._urlBase).pipe(delay(1000));
    }
}
