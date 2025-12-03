import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { DashboardComponent } from './dashboard/dashboard';
import { UserManagementComponent } from './user-management/user-management';
import { AccountsTransactionsComponent } from './accounts-transactions/accounts-transactions';
import { LoanManagementComponent } from './loan-management/loan-management';
import { LoanDetailsComponent } from './loan-details/loan-details';
import { ReportsAnalyticsComponent } from './reports-analytics/reports-analytics';
import { SettingsSystemComponent } from './settings-system-configuration/settings-system-configuration';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { 
    path: 'dashboard', 
    component: DashboardComponent,
    canActivate: [authGuard]
  },
  {
    path: 'users',
    component: UserManagementComponent,
    canActivate: [authGuard]
  },
  { 
    path: 'accounts', 
    component: AccountsTransactionsComponent,
    canActivate: [authGuard]
  },
  { 
    path: 'loans', 
    component: LoanManagementComponent,
    canActivate: [authGuard]
  },
  { 
    path: 'loan-details/:id', 
    component: LoanDetailsComponent,
    canActivate: [authGuard]
  },
  {
    path: 'reports',
    component: ReportsAnalyticsComponent,
    canActivate: [authGuard]
  },
  {
    path: 'settings',
    component: SettingsSystemComponent,
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: '/dashboard' }
];