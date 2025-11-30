import { Component } from '@angular/core';
import { AirportService } from '../airport.service';
import { Router } from '@angular/router';
import { Airport } from '../airport';

@Component({
  selector: 'app-create-airport',
  templateUrl: './create-airport.component.html',
  styleUrls: ['./create-airport.component.css']
})
export class CreateAirportComponent {

  constructor(private flightService: AirportService,
    private router: Router) { }

  
    airports: Airport = new Airport() ;
    
    
    
    
    saveFlight(){
      this.flightService.createAirport(this.airports).subscribe( data =>{
        console.log(data);
        this.goToFlightList();
      },
      error => console.log(error));
    }
  
    goToFlightList(){
      this.router.navigate(['/airport-list']);
    }
    
    onSubmit(){
      console.log(this.airports);
      this.saveFlight();
    }



}


