import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlunoDisciplina } from './aluno-disciplina';

describe('AlunoDisciplina', () => {
  let component: AlunoDisciplina;
  let fixture: ComponentFixture<AlunoDisciplina>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AlunoDisciplina],
    }).compileComponents();

    fixture = TestBed.createComponent(AlunoDisciplina);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
