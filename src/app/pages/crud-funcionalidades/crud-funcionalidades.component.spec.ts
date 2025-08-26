import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CrudFuncionalidadesComponent } from './crud-funcionalidades.component';

describe('CrudFuncionalidadesComponent', () => {
  let component: CrudFuncionalidadesComponent;
  let fixture: ComponentFixture<CrudFuncionalidadesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CrudFuncionalidadesComponent]
    });
    fixture = TestBed.createComponent(CrudFuncionalidadesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
