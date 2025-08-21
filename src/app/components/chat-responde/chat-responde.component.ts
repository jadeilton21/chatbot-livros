
import { Message } from '../../types/message.type';
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'chat-responde',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './chat-responde.component.html',
  styleUrl: './chat-responde.component.scss'
})
export class ChatRespondeComponent {
    @Input() message!: Message;

}
