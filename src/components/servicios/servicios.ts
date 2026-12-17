import { Component, OnInit } from '@angular/core';
import { Servicio } from '../../model/servicio';
import { ServicioService } from '../../services/servicio-service';

@Component({
  imports: [],
  selector: 'app-servicios',
  styleUrl: './servicios.css',
  templateUrl: './servicios.html',
})
export class Servicios implements OnInit{
  protected lista_servicios: Servicio[] = [];
  constructor(private servicioService: ServicioService){};

  inicializaServicios(): void{
    this.servicioService.findAll().subscribe(data => {
      this.lista_servicios = data;
    });
    
  }

  ngOnInit(): void {
    this.inicializaServicios();
  }

}