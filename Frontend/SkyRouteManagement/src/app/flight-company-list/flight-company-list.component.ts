import { Component, OnInit } from '@angular/core';
import { Flight } from '../flight';
import { FlightCompany } from '../flight-company';
import { FlightService } from '../flight-service.service';
import { Router } from '@angular/router';
import { FlightCompanyService } from '../flight-company.service';

@Component({
  selector: 'app-flight-company-list',
  templateUrl: './flight-company-list.component.html',
  styleUrls: ['./flight-company-list.component.css']
})
export class FlightCompanyListComponent implements OnInit{
  // POSTS : any;
  flightCompanies: FlightCompany[] = [];
  companyName : String = "";
 
  constructor(private flightCompanyService: FlightCompanyService,
    private router: Router) { }
    ngOnInIt():void{
      this.getAllCompanyDetails
    }


    viewCompany(companyId : number){   //4
      this.router.navigate(['view-flight-company-details', companyId]);  //'view-flight-details, 4
    }

    deleteCompany(companyId : number){
      var status = confirm("Are you sure to delete this record?");
      if (status == true) {
      this.flightCompanyService.deleteCompany(companyId).subscribe( data => {
        this.getAllCompanyDetails();
      })
    }
      else{
        this.getAllCompanyDetails();
      }
    
    }

    updateCompany(companyId : number){
      this.router.navigate(['update-flight-company', companyId]);
    }
  ngOnInit(): void {
    this.getAllCompanyDetails();
  }
  removeAllCompanies(){
    var status = confirm("Are you sure to delete all the records?");
    if (status == true) {
      this.flightCompanyService.deleteAll().subscribe(details => {
        console.log(details);  //null
        this.getAllCompanyDetails();
      },
        error => {
          console.log(error);
        })
    }
    else{
    this.getAllCompanyDetails();
  }
  }

  
  
  private getAllCompanyDetails() : any{
    this.flightCompanyService.getFlightCompanyList().subscribe(data => {
      this.flightCompanies = data;
      console.log(data);
    });
  }

  searchByCompanyName() : any{
    this.flightCompanyService.searchByCompanyName(this.companyName).subscribe(details => {
      this.flightCompanies= details;
      console.log(details);
    },
      error => {
        console.log(error);
      });
    }}
