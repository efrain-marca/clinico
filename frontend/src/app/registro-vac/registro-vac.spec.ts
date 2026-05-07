import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistroVac } from './registro-vac';

describe('RegistroVac', () => {
  let component: RegistroVac;
  let fixture: ComponentFixture<RegistroVac>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroVac],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistroVac);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
