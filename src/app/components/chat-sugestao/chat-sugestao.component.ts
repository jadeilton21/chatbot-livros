import { CommonModule } from '@angular/common';
import { Component, Output, EventEmitter } from '@angular/core';
import { QuestaoComponent } from '../../icons/questao/questao.component';
import { CuriosidadeComponent } from '../../icons/cusiosidade/cusiosidade.component';
import { HistoriaComponent } from '../../icons/historia/historia.component';
import { title } from 'process';

@Component({
  selector: 'chat-sugestao',
  standalone: true,
  imports: [

        CommonModule,
        QuestaoComponent,
        CuriosidadeComponent,
        HistoriaComponent
  ],
  templateUrl: './chat-sugestao.component.html',
  styleUrl: './chat-sugestao.component.scss'
})
export class ChatSugestaoComponent {


  @Output() questaoSelecionada = new EventEmitter<string>();


  sugestaoTopicos = [
    {
      title:"Dúvidas",
      icon: 'duvida',
      questions: [
        "Qual o Valor para entrar Na Biblioteca?",
        "Quais os horários de funcionamento?",
      ]
    },
    {
      title: "Curiosidades",
      icon: 'curiosidade',
      questions: [
        "Qual o livro mais antigo da biblioteca?",
        "Quantos livros estão disponíveis?",
        "Quais são os gêneros literários mais populares?",
      ]
   },
    {
      title: "História",
      icon: 'historia',
      questions: [
        "Qual é a história da biblioteca?",
        "Quem fundou a biblioteca?",
        "Quais eventos históricos importantes ocorreram na biblioteca?",
      ]
    }

  ]

  selecionarQuestao(value: string) {
    this.questaoSelecionada.emit(value);
}
}
