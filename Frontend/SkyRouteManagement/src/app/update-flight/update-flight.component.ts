import { Component, OnInit } from '@angular/core';
import { FlightService } from '../flight-service.service';
import { Flight } from '../flight';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-update-flight',
  templateUrl: './update-flight.component.html',
  styleUrls: ['./update-flight.component.css']
})
export class UpdateFlightComponent implements OnInit{
  flightId: number = 0;
  flight: Flight = new Flight();
  constructor(private flightService: FlightService,
    private route: ActivatedRoute,
    private router: Router) { }

  ngOnInit(): void {
    this.flightId = this.route.snapshot.params['flightId'];  //1

    this.flightService.getFlightById(this.flightId).subscribe(data => {
      this.flight = data;
    }, error => console.log(error));
  }

  onSubmit(){
    this.flightService.updateFlight(this.flightId, this.flight).subscribe( data =>{
      this.getAllFlightDetails();
    }
    , error => console.log(error));
  }

  getAllFlightDetails(){
    this.router.navigate(['/see-all-flights']);
  }
}
