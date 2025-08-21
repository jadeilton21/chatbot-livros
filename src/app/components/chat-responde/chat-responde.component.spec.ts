import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChatRespondeComponent } from './chat-responde.component';

describe('ChatRespondeComponent', () => {
  let component: ChatRespondeComponent;
  let fixture: ComponentFixture<ChatRespondeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChatRespondeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ChatRespondeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
