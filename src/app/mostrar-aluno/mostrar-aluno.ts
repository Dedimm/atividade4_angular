import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { Aluno } from '../Services/aluno';

@Component({
  selector: 'app-mostrar-aluno',
  standalone: false,
  templateUrl: './mostrar-aluno.html',
  styleUrl: './mostrar-aluno.css',
})
export class MostrarAluno implements OnInit {

  alunos: any[] = [];

  constructor(
    private alunoService: Aluno,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.alunoService.obterAlunos().subscribe({
      next: (dados: any) => {
        this.alunos = dados;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log('erro:', err);
      }
    });
  }

  verDetalhes(ra: any) {
    this.router.navigate(['/aluno-detalhe', ra]);
  }
  verDisciplinas(ra: any) {
  this.router.navigate(['/aluno-disciplina', ra]);
}

  editar(ra: any) {
    this.router.navigate(['/editar-aluno', ra]);
  }
}
