import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroeSearch } from './heroe-search';

describe('HeroeSearch', () => {
  let component: HeroeSearch;
  let fixture: ComponentFixture<HeroeSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroeSearch]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeroeSearch);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
