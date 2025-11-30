import { Component, OnInit } from '@angular/core';
import { Airport } from '../airport';
import { AirportService } from '../airport.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-airport-list',
  templateUrl: './airport-list.component.html',
  styleUrls: ['./airport-list.component.css']
})
export class AirportListComponent implements OnInit{
  
    // POSTS : any;
    airports: Airport[] = [];
    airportName : String = "";
    count : number = 4;
    p : number = 1;
    constructor(private airportService: AirportService,
      private router: Router) { }
      ngOnInIt():void{
        this.getAllAirportDetails
      }
  
  
      viewAirport(airportId : number){   //4
        this.router.navigate(['view-airport-details', airportId]);  //'view-airport-details, 4
      }
  
      deleteAirport(airportId : number){
        var status = confirm("Are you sure to delete this record?");
        if (status == true) {
        this.airportService.deleteAirport(airportId).subscribe( data => {
          this.getAllAirportDetails();
        })
      }
        else{
          this.getAllAirportDetails();
        }
      
      }
  
      updateAirport(id : number){
        this.router.navigate(['update-airport', id]);
      }
    ngOnInit(): void {
      this.getAllAirportDetails();
    }
    removeAllAirports(){
      var status = confirm("Are you sure to delete all the records?");
      if (status == true) {
        this.airportService.deleteAll().subscribe(details => {
          console.log(details);  //null
          this.getAllAirportDetails();
        },
          error => {
            console.log(error);
          })
      }
      else{
      this.getAllAirportDetails();
    }
    }
  
    
  
    
    private getAllAirportDetails() : any{
      this.airportService.getAirportList().subscribe(data => {
        this.airports = data;
        console.log(data);
      });
    }
  
    searchByName() : any{
      this.airportService.searchByName(this.airportName).subscribe(details => {
        this.airports= details;
        console.log(details);
      },
        error => {
          console.log(error);
        });
    }
  }

