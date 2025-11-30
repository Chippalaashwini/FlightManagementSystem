import { Component, OnInit } from '@angular/core';
import { Flight } from '../flight';
import { FlightService } from '../flight-service.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-create-flight',
  templateUrl: './create-flight.component.html',
  styleUrls: ['./create-flight.component.css']
})
export class CreateFlightComponent {

  constructor(private flightService: FlightService,
    private router: Router) { }

    flights : Flight = new Flight();
    
    
    
    saveFlight(){
      this.flightService.createFlight(this.flights).subscribe( data =>{
        console.log(data);
        this.goToFlightList();
      },
      error => console.log(error));
    }
  
    goToFlightList(){
      this.router.navigate(['/see-all-flights']);
    }
    
    onSubmit(){
      console.log(this.flights);
      this.saveFlight();
    }



}
