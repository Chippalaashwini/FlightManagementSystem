import { Component, OnInit } from '@angular/core';
import { FlightCompany } from '../flight-company';
import { ActivatedRoute } from '@angular/router';
import { FlightCompanyService } from '../flight-company.service';

@Component({
  selector: 'app-view-flight-company',
  templateUrl: './view-flight-company.component.html',
  styleUrls: ['./view-flight-company.component.css']
})

  export class ViewFlightCompanyComponent implements OnInit{

    companyId: number = 0;
    particularFlightCompany: FlightCompany = new FlightCompany();
    constructor(private route: ActivatedRoute, private flightCompanyService: FlightCompanyService) { }
  
    ngOnInit(): void {
    
      this.companyId = this.route.snapshot.params['companyId'];  
  
      this.flightCompanyService.getCompanyById(this.companyId).subscribe( data => {
        this.particularFlightCompany = data;
        console.log( this.particularFlightCompany);
      });
    }
  
  }

