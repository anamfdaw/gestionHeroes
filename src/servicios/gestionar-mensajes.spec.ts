import { TestBed } from '@angular/core/testing';

import { GestionarMensajes } from './gestionar-mensajes';

describe('GestionarMensajes', () => {
  let service: GestionarMensajes;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GestionarMensajes);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
