import { Component, OnInit } from '@angular/core';
import { Servicio } from '../../model/servicio';

@Component({
  imports: [],
  selector: 'app-servicios',
  styleUrl: './servicios.css',
  templateUrl: './servicios.html',
})
export class Servicios implements OnInit{
  protected lista_servicios: Servicio[] = [];

  inicializaServicios(): void{
    const servicio1: Servicio = new Servicio(1,"Asesoramiento", "Te ayudamos a encontrar las mejores soluciones mediante una atención personalizada y profesional.");
    const servicio2: Servicio = new Servicio(2, "Consultoría", "Analizamos tus necesidades y te ofrecemos soluciones estratégicas adaptadas a los objetivos de tu negocio.");
    const servicio3: Servicio = new Servicio(3, "Desarrollo web", "Diseñamos y desarrollamos páginas web modernas, intuitivas y adaptadas a todos los dispositivos.");
    const servicio4: Servicio = new Servicio(4, "Diseño gráfico", "Creamos diseños visuales atractivos y profesionales que transmiten la identidad y los valores de tu marca.");
    const servicio5: Servicio = new Servicio(5, "Marketing digital", "Impulsamos tu presencia online mediante estrategias de marketing digital orientadas a aumentar tu visibilidad y captar nuevos clientes.");
    const servicio6: Servicio = new Servicio(6, "Mantenimiento", "Ofrecemos soporte técnico, actualizaciones y mantenimiento continuo para garantizar el correcto funcionamiento de tus proyectos.");

    this.lista_servicios.push(servicio1);
    this.lista_servicios.push(servicio2);
    this.lista_servicios.push(servicio3);
    this.lista_servicios.push(servicio4);
    this.lista_servicios.push(servicio5);
    this.lista_servicios.push(servicio6);
  }

  ngOnInit(): void {
    this.inicializaServicios();
  }

}