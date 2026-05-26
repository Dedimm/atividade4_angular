import { NgModule, Component } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MostrarAluno } from './mostrar-aluno/mostrar-aluno';
import { AlunoDetalhe } from './aluno-detalhe/aluno-detalhe';
import { AlunoDisciplina } from './aluno-disciplina/aluno-disciplina';
import { EditarAluno } from './editar-aluno/editar-aluno';

const routes: Routes = [
  { path: 'alunos', component: MostrarAluno },
  { path: 'aluno-detalhe/:ra', component: AlunoDetalhe },
  { path: 'aluno-disciplina/:ra', component: AlunoDisciplina },
  { path: 'editar-aluno/:ra', component: EditarAluno }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
