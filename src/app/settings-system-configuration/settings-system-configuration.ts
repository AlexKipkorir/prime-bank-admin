import { Component, ViewChild, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SidebarComponent } from '../components/sidebar/sidebar';
import { HeaderComponent } from '../components/header/header';

export interface UserRole {
  id: number;
  name: string;
  description: string;
  accessLevel: string;
  status: 'active' | 'inactive';
  permissions: string[];
}

export interface SettingSection {
  id: string;
  name: string;
  icon: string;
  active: boolean;
}

export interface Toast {
  id: number;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  visible: boolean;
  duration?: number;
}

@Component({
  selector: 'app-settings-system',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent, HeaderComponent],
  templateUrl: './settings-system-configuration.html',
  styleUrls: ['./settings-system-configuration.css']
})
export class SettingsSystemComponent implements OnInit {
  @ViewChild(SidebarComponent) sidebar!: SidebarComponent;

  // Loading states
  isLoading = true;
  isSaving = false;

  // Toast notifications
  toasts: Toast[] = [];
  private toastIdCounter = 0;

  // Active section
  activeSection = 'user-roles';

  // Setting sections
  settingSections: SettingSection[] = [
    { id: 'user-roles', name: 'User Roles & Permissions', icon: 'shield_person', active: true },
    { id: 'account-transactions', name: 'Account & Transactions', icon: 'receipt_long', active: false },
    { id: 'loan-configuration', name: 'Loan Configuration', icon: 'account_balance', active: false },
    { id: 'notifications-alerts', name: 'Notifications & Alerts', icon: 'notifications', active: false },
    { id: 'interface-theme', name: 'Interface & Theme', icon: 'palette', active: false },
    { id: 'system-maintenance', name: 'System Maintenance', icon: 'build', active: false },
    { id: 'developer-options', name: 'Developer Options', icon: 'code', active: false }
  ];

  // User Roles Data
  userRoles: UserRole[] = [
    {
      id: 1,
      name: 'Administrator',
      description: 'Full system access and configuration rights.',
      accessLevel: 'Level 1',
      status: 'active',
      permissions: ['all']
    },
    {
      id: 2,
      name: 'Loan Officer',
      description: 'Manages loan applications and customer verification.',
      accessLevel: 'Level 3',
      status: 'active',
      permissions: ['loans', 'customers', 'reports']
    },
    {
      id: 3,
      name: 'Auditor',
      description: 'Read-only access for auditing and compliance checks.',
      accessLevel: 'Level 5',
      status: 'inactive',
      permissions: ['reports', 'audit']
    },
    {
      id: 4,
      name: 'Customer Service',
      description: 'Handles customer inquiries and basic account operations.',
      accessLevel: 'Level 4',
      status: 'active',
      permissions: ['customers', 'accounts']
    },
    {
      id: 5,
      name: 'Teller',
      description: 'Processes transactions and cash operations.',
      accessLevel: 'Level 6',
      status: 'active',
      permissions: ['transactions', 'accounts']
    }
  ];

  // Account & Transaction Settings
  accountSettings = {
    minBalance: 1000,
    dailyLimit: 50000,
    currency: 'KES',
    twoFactor: true,
    loggingLevel: 'normal' as 'normal' | 'verbose' | 'audit'
  };

  // Loan Configuration
  loanSettings = {
    interestPolicy: 'automated' as 'manual' | 'automated',
    defaultRate: 12.5,
    maxAmount: 5000000,
    collateralRequired: true,
    autoSchedule: true
  };

  // Notification Settings
  notificationSettings = {
    email: {
      loanEvents: true,
      systemWarnings: true,
      transactionUpdates: false
    },
    sms: {
      loanEvents: false,
      systemWarnings: true,
      transactionUpdates: true
    },
    push: {
      loanEvents: true,
      systemWarnings: false,
      transactionUpdates: true
    },
    frequency: 'instant' as 'instant' | 'hourly' | 'daily',
    soundTheme: 'default'
  };

  // Theme Settings
  themeSettings = {
    primaryColor: '#004aad',
    accentColor: '#00b4d8',
    sidebarMode: 'expanded' as 'collapsed' | 'expanded',
    tableDensity: 'comfortable' as 'compact' | 'comfortable',
    fontStyle: 'inter'
  };

  // System Maintenance
  maintenanceSettings = {
    backupSchedule: 'daily' as 'daily' | 'weekly' | 'manual',
    healthMonitor: true,
    errorLogging: 'file' as 'file' | 'cloud' | 'off',
    lastBackup: '2024-01-15 02:00:00',
    systemStatus: 'healthy' as 'healthy' | 'warning' | 'error'
  };

  // Developer Options
  developerSettings = {
    apiEndpoint: 'https://api.primebank.com/v1',
    debugMode: false,
    experimentalFeatures: false,
    version: '2.1.0',
    buildNumber: '20240115.1'
  };

  // Color options for theme customization
  colorOptions = [
    { name: 'Deep Blue', value: '#004aad' },
    { name: 'Royal Blue', value: '#1e40af' },
    { name: 'Navy Blue', value: '#1e3a8a' },
    { name: 'Sky Blue', value: '#0369a1' }
  ];

  accentColorOptions = [
    { name: 'Aqua', value: '#00b4d8' },
    { name: 'Teal', value: '#0d9488' },
    { name: 'Emerald', value: '#10b981' },
    { name: 'Violet', value: '#8b5cf6' }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Simulate data loading for exactly 2 seconds
    this.simulateDataLoading();
  }

  private simulateDataLoading(): void {
    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }

  // Toast methods (same pattern as Reports & Analytics)
  showToast(type: 'success' | 'error' | 'warning' | 'info', title: string, message: string, duration: number = 5000): void {
    const toast: Toast = {
      id: this.toastIdCounter++,
      type,
      title,
      message,
      visible: true,
      duration
    };

    this.toasts.push(toast);

    setTimeout(() => {
      this.removeToast(toast.id);
    }, duration);
  }

  removeToast(id: number): void {
    const toastIndex = this.toasts.findIndex(t => t.id === id);
    if (toastIndex > -1) {
      this.toasts[toastIndex].visible = false;
      setTimeout(() => {
        this.toasts = this.toasts.filter(t => t.id !== id);
      }, 300);
    }
  }

  getToastClass(type: string): string {
    const baseClasses = 'rounded-xl p-4 shadow-lg border-l-4 transform transition-all duration-300';
    switch (type) {
      case 'success':
        return `${baseClasses} bg-green-50 border-green-500 text-green-800`;
      case 'error':
        return `${baseClasses} bg-red-50 border-red-500 text-red-800`;
      case 'warning':
        return `${baseClasses} bg-yellow-50 border-yellow-500 text-yellow-800`;
      case 'info':
        return `${baseClasses} bg-blue-50 border-blue-500 text-blue-800`;
      default:
        return `${baseClasses} bg-gray-50 border-gray-500 text-gray-800`;
    }
  }

  getToastIcon(type: string): string {
    switch (type) {
      case 'success':
        return 'check_circle';
      case 'error':
        return 'error';
      case 'warning':
        return 'warning';
      case 'info':
        return 'info';
      default:
        return 'notifications';
    }
  }

  getToastIconClass(type: string): string {
    switch (type) {
      case 'success':
        return 'text-green-500';
      case 'error':
        return 'text-red-500';
      case 'warning':
        return 'text-yellow-500';
      case 'info':
        return 'text-blue-500';
      default:
        return 'text-gray-500';
    }
  }

  // Section navigation
  setActiveSection(sectionId: string): void {
    this.activeSection = sectionId;
    this.settingSections.forEach(section => {
      section.active = section.id === sectionId;
    });
    this.showToast('info', 'Section Changed', `Now viewing ${this.getSectionDisplayName(sectionId)}`);
  }

  getSectionDisplayName(sectionId: string): string {
    const section = this.settingSections.find(s => s.id === sectionId);
    return section ? section.name : sectionId;
  }

  // Action methods
  saveChanges(): void {
    this.isSaving = true;
    this.showToast('info', 'Saving Changes', 'Updating system configuration...');

    // Simulate API call
    setTimeout(() => {
      this.isSaving = false;
      this.showToast('success', 'Changes Saved', 'All settings have been updated successfully');
    }, 1500);
  }

  resetToDefaults(): void {
    this.showToast('warning', 'Reset Confirmation', 'Are you sure you want to reset all settings to default values? This action cannot be undone.', 6000);
    // In a real app, this would show a confirmation dialog and then reset values
  }

  toggleRoleStatus(role: UserRole): void {
    role.status = role.status === 'active' ? 'inactive' : 'active';
    this.showToast('info', 'Role Updated', `${role.name} status changed to ${role.status}`);
  }

  addNewRole(): void {
    this.showToast('info', 'Add Role', 'Opening role creation dialog...');
    // In a real app, this would open a modal
  }

  editRole(role: UserRole): void {
    this.showToast('info', 'Edit Role', `Editing ${role.name} permissions...`);
  }

  deleteRole(role: UserRole): void {
    this.showToast('warning', 'Delete Role', `Are you sure you want to delete ${role.name}? This action cannot be undone.`, 6000);
  }

  testConfiguration(): void {
    this.showToast('info', 'Testing Configuration', 'Validating system settings...');
    
    setTimeout(() => {
      this.showToast('success', 'Configuration Valid', 'All settings are properly configured');
    }, 2000);
  }

  clearCache(): void {
    this.showToast('info', 'Clearing Cache', 'Removing temporary files...');
    
    setTimeout(() => {
      this.showToast('success', 'Cache Cleared', 'All temporary files have been removed');
    }, 1500);
  }

  checkForUpdates(): void {
    this.showToast('info', 'Checking Updates', 'Looking for system updates...');
    
    setTimeout(() => {
      this.showToast('success', 'System Up to Date', 'You are running the latest version');
    }, 2500);
  }

  // Theme toggle (light mode only as requested)
  toggleTheme(): void {
    this.showToast('info', 'Theme', 'Light theme is currently active');
  }

  // Helper methods
  getStatusClass(status: string): string {
    return status === 'active' 
      ? 'inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800'
      : 'inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800';
  }

  getSystemStatusClass(status: string): string {
    switch (status) {
      case 'healthy':
        return 'inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800';
      case 'warning':
        return 'inline-flex items-center rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-800';
      case 'error':
        return 'inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-800';
      default:
        return 'inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-800';
    }
  }

  getSystemStatusIcon(status: string): string {
    switch (status) {
      case 'healthy':
        return 'check_circle';
      case 'warning':
        return 'warning';
      case 'error':
        return 'error';
      default:
        return 'help';
    }
  }

  // Notification preview
  getNotificationPreviewClass(): string {
    return `border-l-4 ${this.notificationSettings.soundTheme === 'default' ? 'border-blue-500 bg-blue-50' : 'border-green-500 bg-green-50'}`;
  }

  // Theme preview update
  updateThemePreview(): void {
    this.showToast('info', 'Theme Updated', 'Interface preview updated with new colors');
  }
}