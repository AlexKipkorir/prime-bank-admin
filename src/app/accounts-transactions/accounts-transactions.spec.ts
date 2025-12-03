import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountsTransactions } from './accounts-transactions';

describe('AccountsTransactions', () => {
  let component: AccountsTransactions;
  let fixture: ComponentFixture<AccountsTransactions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountsTransactions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccountsTransactions);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
