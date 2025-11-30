import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateFlightCompanyComponent } from './update-flight-company.component';

describe('UpdateFlightCompanyComponent', () => {
  let component: UpdateFlightCompanyComponent;
  let fixture: ComponentFixture<UpdateFlightCompanyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UpdateFlightCompanyComponent]
    });
    fixture = TestBed.createComponent(UpdateFlightCompanyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
