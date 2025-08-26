import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SituacaoSwitchComponent } from './situacao-switch.component';

describe('TestComponent', () => {
  let component: SituacaoSwitchComponent;
  let fixture: ComponentFixture<SituacaoSwitchComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SituacaoSwitchComponent]
    });
    fixture = TestBed.createComponent(SituacaoSwitchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
