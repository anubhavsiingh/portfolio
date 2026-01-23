import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OauthSecurityComponent } from './oauth-security.component';

describe('OauthSecurityComponent', () => {
  let component: OauthSecurityComponent;
  let fixture: ComponentFixture<OauthSecurityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OauthSecurityComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OauthSecurityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
