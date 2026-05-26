import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Aluno } from '../Services/aluno';

@Component({
  selector: 'app-aluno-disciplina',
  standalone: false,
  templateUrl: './aluno-disciplina.html',
  styleUrl: './aluno-disciplina.css',
})
export class AlunoDisciplina implements OnInit {

  disciplinas: any[] = [];
  ra: any;

  constructor(
    private alunoService: Aluno,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.ra = this.route.snapshot.paramMap.get('ra');
    this.alunoService.obterDisciplinasPorRa(this.ra).subscribe({
      next: (dados: any) => {
        this.disciplinas = dados;
        this.cdr.detectChanges();
      },
      error: (err) => console.log('erro:', err)
    });
  }

  voltar() {
    this.router.navigate(['/aluno-detalhe', this.ra]);
  }
}
