import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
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
  constructor(private servicioService: ServicioService, private cdr: ChangeDetectorRef){};

  inicializaServicios(): void{
    this.servicioService.findAll().subscribe(data => {
      this.lista_servicios = data;
      console.log(data);
      this.cdr.detectChanges();
    });
    
  }

  ngOnInit(): void {
    this.inicializaServicios();
  }

  filtrarPares(): void{
    this.lista_servicios = this.lista_servicios.filter(servicio => servicio.id%2 == 0);
  }

}