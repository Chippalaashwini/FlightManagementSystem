import { Component, OnInit } from '@angular/core';
import { FlightCompany } from '../flight-company';
import { ActivatedRoute, Router } from '@angular/router';
import { FlightCompanyService } from '../flight-company.service';

@Component({
  selector: 'app-update-flight-company',
  templateUrl: './update-flight-company.component.html',
  styleUrls: ['./update-flight-company.component.css']
})
  export class UpdateFlightCompanyComponent  implements OnInit{
    companyId: number = 0;
    flightCompany: FlightCompany = new FlightCompany();
    constructor(private flightCompanyService: FlightCompanyService,
      private route: ActivatedRoute,
      private router: Router) { }
  
    ngOnInit(): void {
      this.companyId = this.route.snapshot.params['companyId'];  //1
  
      this.flightCompanyService.getCompanyById(this.companyId).subscribe(data => {
        this.flightCompany = data;
      }, error => console.log(error));
    }
  
    onSubmit(){
      this.flightCompanyService.updateCompany(this.companyId, this.flightCompany).subscribe( data =>{
        this.getAllFlightDetails();
      }
      , error => console.log(error));
    }
  
    getAllFlightDetails(){
      this.router.navigate(['/flight-company-list']);
    }
  }

