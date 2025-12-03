import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SettingsSystemConfiguration } from './settings-system-configuration';

describe('SettingsSystemConfiguration', () => {
  let component: SettingsSystemConfiguration;
  let fixture: ComponentFixture<SettingsSystemConfiguration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SettingsSystemConfiguration]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SettingsSystemConfiguration);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
