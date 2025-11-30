import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateFlightCompanyComponent } from './create-flight-company.component';

describe('CreateFlightCompanyComponent', () => {
  let component: CreateFlightCompanyComponent;
  let fixture: ComponentFixture<CreateFlightCompanyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CreateFlightCompanyComponent]
    });
    fixture = TestBed.createComponent(CreateFlightCompanyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
