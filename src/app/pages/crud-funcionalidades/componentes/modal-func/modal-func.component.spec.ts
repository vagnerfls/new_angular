import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalFuncComponent } from './modal-func.component';

describe('ModalFuncComponent', () => {
  let component: ModalFuncComponent;
  let fixture: ComponentFixture<ModalFuncComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModalFuncComponent]
    });
    fixture = TestBed.createComponent(ModalFuncComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
