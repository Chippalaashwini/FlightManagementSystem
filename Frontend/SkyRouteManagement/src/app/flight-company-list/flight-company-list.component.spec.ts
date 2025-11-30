import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlightCompanyListComponent } from './flight-company-list.component';

describe('FlightCompanyListComponent', () => {
  let component: FlightCompanyListComponent;
  let fixture: ComponentFixture<FlightCompanyListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FlightCompanyListComponent]
    });
    fixture = TestBed.createComponent(FlightCompanyListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
