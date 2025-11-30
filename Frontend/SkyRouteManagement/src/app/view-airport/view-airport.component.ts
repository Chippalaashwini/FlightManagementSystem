import { Component } from '@angular/core';
import { Airport } from '../airport';
import { ActivatedRoute } from '@angular/router';
import { AirportService } from '../airport.service';

@Component({
  selector: 'app-view-airport',
  templateUrl: './view-airport.component.html',
  styleUrls: ['./view-airport.component.css']
})
export class ViewAirportComponent {

    airportId: number = 0;
    particularAirport: Airport = new Airport();
    constructor(private route: ActivatedRoute, private airportService: AirportService) { }
  
    ngOnInit(): void {
    
      this.airportId = this.route.snapshot.params['airportId'];  
  
      this.airportService.getAirportById(this.airportId).subscribe( data => {
        this.particularAirport = data;
        console.log( this.particularAirport);
      });
    }
  
  }

