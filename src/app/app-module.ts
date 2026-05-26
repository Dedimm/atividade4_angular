import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { MostrarAluno } from './mostrar-aluno/mostrar-aluno';
import { AlunoDetalhe } from './aluno-detalhe/aluno-detalhe';
import { AlunoDisciplina } from './aluno-disciplina/aluno-disciplina';
import { EditarAluno } from './editar-aluno/editar-aluno';

@NgModule({
  declarations: [App, MostrarAluno, AlunoDetalhe, AlunoDisciplina, EditarAluno],
  imports: [BrowserModule, AppRoutingModule, FormsModule, HttpClientModule, CommonModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
