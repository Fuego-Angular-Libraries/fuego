import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataMaskComponent } from './data-mask.component';

describe('DataMaskComponent', () => {
  let component: DataMaskComponent;
  let fixture: ComponentFixture<DataMaskComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataMaskComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataMaskComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
