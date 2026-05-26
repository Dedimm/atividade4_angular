import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Aluno } from '../Services/aluno';

@Component({
  selector: 'app-editar-aluno',
  standalone: false,
  templateUrl: './editar-aluno.html',
  styleUrl: './editar-aluno.css',
})
export class EditarAluno implements OnInit {

  aluno: any = null;
  ra: any;

  constructor(
    private alunoService: Aluno,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.ra = this.route.snapshot.paramMap.get('ra');
    this.alunoService.obterAlunoPorRa(this.ra).subscribe({
      next: (dados: any) => {
        this.aluno = dados;
        this.cdr.detectChanges();
      },
      error: (err) => console.log('erro:', err)
    });
  }

 salvar() {
  this.alunoService.editarAluno(this.ra, this.aluno).subscribe({
    next: () => {
      alert('Aluno atualizado com sucesso!');
      this.router.navigate(['/alunos']);
    },
    error: (err) => console.log('erro:', err)
  });
}

  voltar() {
    this.router.navigate(['/alunos']);
  }
}
