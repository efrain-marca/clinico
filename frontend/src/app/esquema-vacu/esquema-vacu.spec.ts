import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EsquemaVacu } from './esquema-vacu';

describe('EsquemaVacu', () => {
  let component: EsquemaVacu;
  let fixture: ComponentFixture<EsquemaVacu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EsquemaVacu],
    }).compileComponents();

    fixture = TestBed.createComponent(EsquemaVacu);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
