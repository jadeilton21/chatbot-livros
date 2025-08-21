import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChatSugestaoComponent } from './chat-sugestao.component';

describe('ChatSugestaoComponent', () => {
  let component: ChatSugestaoComponent;
  let fixture: ComponentFixture<ChatSugestaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChatSugestaoComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ChatSugestaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
