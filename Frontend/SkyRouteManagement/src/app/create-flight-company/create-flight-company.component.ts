import { Component } from '@angular/core';
import { FlightCompanyService } from '../flight-company.service';
import { Router } from '@angular/router';
import { FlightCompany } from '../flight-company';

@Component({
  selector: 'app-create-flight-company',
  templateUrl: './create-flight-company.component.html',
  styleUrls: ['./create-flight-company.component.css']
})
export class CreateFlightCompanyComponent {

  constructor(private flightService: FlightCompanyService,
    private router: Router) { }

    
    flightCompanies: FlightCompany = new FlightCompany();
    
    
    saveFlight(){
      this.flightService.createCompany(this. flightCompanies).subscribe( data =>{
        console.log(data);
        this.goToFlightList();
      },
      error => console.log(error));
    }
  
    goToFlightList(){
      this.router.navigate(['/flight-company-list']);
    }
    
    onSubmit(){
      console.log(this. flightCompanies);
      this.saveFlight();
    }



}


