import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewFlightCompanyComponent } from './view-flight-company.component';

describe('ViewFlightCompanyComponent', () => {
  let component: ViewFlightCompanyComponent;
  let fixture: ComponentFixture<ViewFlightCompanyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ViewFlightCompanyComponent]
    });
    fixture = TestBed.createComponent(ViewFlightCompanyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
