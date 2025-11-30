import { Component, OnInit } from '@angular/core';
import { Flight } from '../flight';

import { Router } from '@angular/router';
import { FlightService } from '../flight-service.service';

@Component({
  selector: 'app-flight-list',
  templateUrl: './flight-list.component.html',
  styleUrls: ['./flight-list.component.css']
})
export class FlightListComponent implements OnInit {

  flights: Flight[] = [];
  flightName : string = "";
  constructor(private flightService: FlightService,
    private router: Router) { }

viewFlight(flightId:number){
  this.router.navigate(['view-flight-details',flightId]);
  
}

  ngOnInit(): void {
    this.getFlights();
  }
  searchByName() : any{
    this.flightService.searchByFlightName(this.flightName).subscribe(details => {
      this.flights= details;
      console.log(details);
    },
      error => {
        console.log(error);
      });
  }
  removeAllFlights() : void{
    var status = confirm("Are you sure to delete all the records?");
    if (status == true) {
      this.flightService.deleteAll().subscribe(details => {
        console.log(details);
        this.getFlights();
      },
        error => {
          console.log(error);
        })
    }
    else{
    this.getFlights();
  }
  }
  getIsDomestic() {
    this.flightService.findByDomesticFLights().subscribe({
      next: (res) => {
      console.log(res);
      this.flights = res;
    },
    error: (e) => console.error(e)
  });
  }

  getNonDomestic(){
    this.flightService.findByNonDomesticFLights().subscribe({
      next: (res) => {
      console.log(res);
      this.flights = res;
    },
    error: (e) => console.error(e)
  });
  }
  private getFlights(): any{
    this.flightService.getFlightList().subscribe(data => {
      this.flights = data;
      console.log(data);
    });
  }

  flightDetails(flightId: number){
    this.router.navigate(['flight-details', flightId]);
  }

  updateFlight(flightId: number){
    this.router.navigate(['update-flight', flightId]);
  }

  deleteFlight(flightId: number){
    var status = confirm("Are you sure to delete this record?");
    if (status == true) {
    this.flightService.deleteFlight(flightId).subscribe( data => {
      this.getFlights();
    })
  }
    else{
      this.getFlights();
    }
  }
  getFlightsBySorting(option:string){
  
    switch(option){
      case "ticketCostLow":
        this.flightService.SortingTicketCost("asc","ticketCost").subscribe(data=>{
          this.flights=data;
          console.log(data);
        },error=>{console.log(error)}
        )
        break;
        case "ticketCostHigh":
        this.flightService.SortingTicketCost("desc","ticketCost").subscribe(data=>{
          this.flights=data;
          console.log(data)
        },error=>{console.log(error)}
        )
        break;
        case "ratingLow":
          this.flightService.SortRating("asc","rating").subscribe(data=>{
            this.flights=data;
            console.log(data)
          },error=>{console.log(error)}
          )
          break;
          case "ratingHigh":
            this.flightService.SortRating("desc","rating").subscribe(data=>{
              this.flights=data;
              console.log(data)
            },error=>{console.log(error)}
            )
  
    }
  }
}
