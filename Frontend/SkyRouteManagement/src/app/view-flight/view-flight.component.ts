import { Component, OnInit } from '@angular/core';
import { FlightService } from '../flight-service.service';
import { ActivatedRoute } from '@angular/router';
import { Flight } from '../flight';

@Component({
  selector: 'app-view-flight',
  templateUrl: './view-flight.component.html',
  styleUrls: ['./view-flight.component.css']
})
export class ViewFlightComponent implements OnInit{

  flightId : number = 0;
  particularFlight: Flight = new Flight();
  constructor(private route: ActivatedRoute, private flightService: FlightService) { }

  ngOnInit(): void {
  
    this.flightId = this.route.snapshot.params['flightId'];  

    this.flightService.getFlightById(this.flightId).subscribe( data => {
      this.particularFlight = data;
      console.log( this.particularFlight);
    });
  }

}