import { Component, Input } from '@angular/core';
import { ChatRespondeComponent } from '../chat-responde/chat-responde.component';
import { CommonModule } from '@angular/common';
import { Message } from '../../types/message.type';

@Component({
  selector: 'chat-dialogo',
  standalone: true,
  imports: [
    ChatRespondeComponent,
    CommonModule
  ],
  templateUrl: './chat-dialogo.component.html',
  styleUrl: './chat-dialogo.component.scss'
})
export class ChatDialogoComponent {


  @Input() messages: Message[] = [];

}
