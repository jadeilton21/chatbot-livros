import { AfterViewInit, Component } from '@angular/core';
import { BibliotecaComponent } from '../../icons/biblioteca/biblioteca.component';
import { ArrowLeftComponent } from '../../icons/arrow-left/arrow-left.component';
import { ChatSugestaoComponent } from '../../components/chat-sugestao/chat-sugestao.component';
import { CommonModule } from '@angular/common';
import { Message } from '../../types/message.type';
import { ChatDialogoComponent } from '../../components/chat-dialogo/chat-dialogo.component';
import { MessageService } from '../../services/message.service';
import { HttpClientModule } from '@angular/common/http';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SendComponent } from '../../icons/send/send.component';
;
@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [
    CommonModule,
    SendComponent,
    ArrowLeftComponent,
    BibliotecaComponent,
    ChatSugestaoComponent,
    ReactiveFormsModule,
    ChatDialogoComponent,
    HttpClientModule




  ],

  providers: [
    MessageService
  ],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss'
})
export class ChatComponent implements AfterViewInit{

   messages: Message[] = [];
   chatForm!: FormGroup;

 constructor(private service: MessageService){
    this.chatForm = new FormGroup({
      message: new FormControl('', [Validators.required])
    });
  }

  apagarMensagens() {
    this.messages = []; // Esvazia o array
  }
  ngAfterViewInit(): void {
    this.messages = JSON.parse(localStorage.getItem("messages") ?? "[]")
  }

  updateLocalStorage(){
    localStorage.setItem("messages", JSON.stringify(this.messages))
  }

  submit(){
    this.sendNewMessage(this.chatForm.value.message);
    this.chatForm.reset();
  }

  sendNewMessage(question: string){
    this.messages.push({
      type: 'request',
      message: question
    })

    this.updateLocalStorage()
    this.sendMessage(question)
  }

  sendMessage(message: string){
    this.service.send(message).subscribe({
      next: (body) => {
        this.messages.push({
          type: "response",
          message: body.response
        })
        this.updateLocalStorage()
      }
    })
  }
}
