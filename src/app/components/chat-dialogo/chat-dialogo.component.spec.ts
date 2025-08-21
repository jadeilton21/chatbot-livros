import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChatDialogoComponent } from './chat-dialogo.component';

describe('ChatDialogoComponent', () => {
  let component: ChatDialogoComponent;
  let fixture: ComponentFixture<ChatDialogoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChatDialogoComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ChatDialogoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
