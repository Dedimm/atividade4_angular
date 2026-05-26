import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MostrarAluno } from './mostrar-aluno';

describe('MostrarAluno', () => {
  let component: MostrarAluno;
  let fixture: ComponentFixture<MostrarAluno>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MostrarAluno],
    }).compileComponents();

    fixture = TestBed.createComponent(MostrarAluno);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
