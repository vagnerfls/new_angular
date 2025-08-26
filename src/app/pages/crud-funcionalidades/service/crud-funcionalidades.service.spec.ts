import { TestBed } from '@angular/core/testing';

import { CrudFuncionalidadesService } from './crud-funcionalidades.service';

describe('CrudFuncionalidadesService', () => {
  let service: CrudFuncionalidadesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CrudFuncionalidadesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
