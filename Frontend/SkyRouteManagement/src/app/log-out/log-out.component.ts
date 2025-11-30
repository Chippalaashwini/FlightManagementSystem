import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../user.service';

@Component({
  selector: 'app-log-out',
  templateUrl: './log-out.component.html',
  styleUrls: ['./log-out.component.css']
})
export class LogOutComponent implements OnInit {
  constructor(private userService: UserService,
    private router: Router) { }

    ngOnInit() {
     
      var status=confirm("Are you sure you want to logout?");
      if(status==true){
        this.userService.logOut();
       this.router.navigate(['/logout']);

      }
      else{

       this.router.navigate(['see-all-flights']);
      }
     
    }
   
  }