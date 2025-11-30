import { Component, OnInit } from '@angular/core';
import { AirportService } from '../airport.service';
import { Airport } from '../airport';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-update-airport',
  templateUrl: './update-airport.component.html',
  styleUrls: ['./update-airport.component.css']
})
export class UpdateAirportComponent implements OnInit{
    airportId: number = 0;
    airport: Airport = new Airport();
    constructor(private airportService: AirportService,
      private route: ActivatedRoute,
      private router: Router) { }
  
    ngOnInit(): void {
      this.airportId = this.route.snapshot.params['airportId'];  //1
  
      this.airportService.getAirportById(this.airportId).subscribe(data => {
        this.airport = data;
      }, error => console.log(error));
    }
  
    onSubmit(){
      this.airportService.updateAirport(this.airportId, this.airport).subscribe( data =>{
        this.getAllAirportDetails();
      }
      , error => console.log(error));
    }
  
    getAllAirportDetails(){
      this.router.navigate(['/airport-list']);
    }
  }

