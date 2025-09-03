import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Pergunta {
  enunciado: string;
  opcoes: string[];
  respostaCorreta: number;
  selecionada?: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  titulo = 'Quiz BTG';

  passoAtual = 0;
  mostrarResultado = false;

  perguntas: Pergunta[] = [
    { enunciado: 'Qual é o resultado de 2 + 2?', opcoes: ['2', '3', '4', '5'], respostaCorreta: 2 },
    { enunciado: 'Qual é o resultado de 1 + 2?', opcoes: ['2', '3', '4', '5'], respostaCorreta: 1 }
  ];

  get quantidadeAcertos() {
    return this.perguntas.filter(p => p.selecionada === p.respostaCorreta).length;
  }

  avancar() {
    if (this.passoAtual < this.perguntas.length - 1) {
      this.passoAtual++;
    }
  }

  voltar() {
    if (this.passoAtual > 0) {
      this.passoAtual--;
    }
  }

  finalizar() {
    this.mostrarResultado = true;
  }

  reiniciar() {
    this.perguntas.forEach(p => p.selecionada = undefined);
    this.passoAtual = 0;
    this.mostrarResultado = false;
  }
}
