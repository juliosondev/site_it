import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Globo } from './globo';

describe('Globo', () => {
  let component: Globo;
  let fixture: ComponentFixture<Globo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Globo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Globo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
