import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Aluno {

  private apiUrl = 'http://localhost:4200/api/';

  constructor(private http: HttpClient) { }

  obterAlunos() {
    return this.http.get(`${this.apiUrl}alunos`);
  }

  obterAlunoPorRa(ra: any) {
    return this.http.get(`${this.apiUrl}alunos/${ra}`);
  }

  obterDisciplinasPorRa(ra: any) {
    return this.http.get(`${this.apiUrl}alunos/${ra}/disciplinas`);
  }

  editarAluno(ra: any, aluno: any) {
    return this.http.put(`${this.apiUrl}alunos/${ra}`, aluno);
  }
}
