import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Aluno } from '../Services/aluno';

@Component({
  selector: 'app-aluno-detalhe',
  standalone: false,
  templateUrl: './aluno-detalhe.html',
  styleUrl: './aluno-detalhe.css',
})
export class AlunoDetalhe implements OnInit {

  aluno: any = null;

  constructor(
    private alunoService: Aluno,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    const ra = this.route.snapshot.paramMap.get('ra');
    this.alunoService.obterAlunoPorRa(ra).subscribe({
      next: (dados: any) => {
        console.log(dados);
        this.aluno = dados;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log('erro:', err);
      }
    });
  }

  voltar() {
    this.router.navigate(['/alunos']);
  }
}
