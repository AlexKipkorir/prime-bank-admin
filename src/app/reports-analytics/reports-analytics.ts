import { Component, ViewChild, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SidebarComponent } from '../components/sidebar/sidebar';
import { HeaderComponent } from '../components/header/header';

export interface Report {
  id: number;
  type: string;
  period: string;
  generatedBy: string;
  lastUpdated: string;
  status: 'completed' | 'generating' | 'failed';
}

export interface StatCard {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative';
  trend: 'up' | 'down';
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
  selector: 'app-reports-analytics',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent, HeaderComponent],
  templateUrl: './reports-analytics.html',
  styleUrls: ['./reports-analytics.css']
})
export class ReportsAnalyticsComponent implements OnInit, AfterViewInit {
  @ViewChild(SidebarComponent) sidebar!: SidebarComponent;
  @ViewChild('lineChart') lineChart!: ElementRef;
  @ViewChild('barChart') barChart!: ElementRef;

  // Loading states
  isLoading = true;
  isChartLoading = true;
  isTableLoading = true;

  // Toast notifications
  toasts: Toast[] = [];
  private toastIdCounter = 0;

  // Time period filter
  selectedPeriod: string = 'this-month';
  isLiveMode: boolean = false;

  // Mock data
  statCards: StatCard[] = [
    {
      title: 'Active Users',
      value: '12,420',
      change: '+4.2%',
      changeType: 'positive',
      trend: 'up'
    },
    {
      title: 'Transaction Volume',
      value: 'KES 184M',
      change: '+8.7%',
      changeType: 'positive',
      trend: 'up'
    },
    {
      title: 'Total Loans Issued',
      value: '2,043',
      change: '+2.5%',
      changeType: 'positive',
      trend: 'up'
    },
    {
      title: 'Loan Approval Rate',
      value: '84%',
      change: '+1.3%',
      changeType: 'positive',
      trend: 'up'
    },
    {
      title: 'Avg. Account Balance',
      value: 'KES 76,500',
      change: '-0.5%',
      changeType: 'negative',
      trend: 'down'
    },
    {
      title: 'Revenue Growth',
      value: 'KES 1.2M',
      change: '+6.1%',
      changeType: 'positive',
      trend: 'up'
    }
  ];

  reports: Report[] = [
    {
      id: 1,
      type: 'Transaction Volume Summary',
      period: 'Oct 1 - Oct 31, 2023',
      generatedBy: 'Admin User',
      lastUpdated: 'Nov 1, 2023, 09:00 AM',
      status: 'completed'
    },
    {
      id: 2,
      type: 'Loan Approval Analysis',
      period: 'Oct 1 - Oct 31, 2023',
      generatedBy: 'Jane Doe',
      lastUpdated: 'Nov 1, 2023, 08:30 AM',
      status: 'completed'
    },
    {
      id: 3,
      type: 'User Growth Report',
      period: 'Q3 2023',
      generatedBy: 'Admin User',
      lastUpdated: 'Oct 2, 2023, 11:45 AM',
      status: 'completed'
    },
    {
      id: 4,
      type: 'Revenue by Channel',
      period: 'Oct 2023',
      generatedBy: 'System Auto-Gen',
      lastUpdated: 'Nov 1, 2023, 12:00 AM',
      status: 'completed'
    }
  ];

  // Chart data
  lineChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    values: [65, 59, 80, 81, 56, 55, 40, 65, 59, 80, 81, 90]
  };

  barChartData = [
    { type: 'Business', approved: 65, rejected: 20, pending: 15 },
    { type: 'Personal', approved: 75, rejected: 15, pending: 10 },
    { type: 'Mortgages', approved: 85, rejected: 5, pending: 10 },
    { type: 'Education', approved: 80, rejected: 10, pending: 10 }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Start the loading simulation
    this.simulateDataLoading();
  }

  ngAfterViewInit(): void {
    // Initialize charts after view is ready
    // This will be called after the loading completes
  }

  private simulateDataLoading(): void {
    // Show loading for exactly 2 seconds, then display all data
    setTimeout(() => {
      this.isLoading = false;
      this.isChartLoading = false;
      this.isTableLoading = false;
      
      // Initialize charts after data is loaded
      setTimeout(() => {
        this.initializeCharts();
      }, 100);
    }, 2000);
  }

  private initializeCharts(): void {
    this.animateLineChart();
    this.animateBarChart();
  }

  private animateLineChart(): void {
    const path = this.lineChart?.nativeElement?.querySelector('path');
    if (path) {
      path.style.strokeDasharray = path.getTotalLength();
      path.style.strokeDashoffset = path.getTotalLength();
      path.style.animation = 'drawLine 2s ease-in-out forwards';
    }
  }

  private animateBarChart(): void {
    const bars = this.barChart?.nativeElement?.querySelectorAll('.bar-segment');
    bars?.forEach((bar: HTMLElement, index: number) => {
      bar.style.animation = `growBar 1s ease-in-out ${index * 0.2}s forwards`;
    });
  }

  // Toast methods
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
        return `${baseClasses} bg-green-50 dark:bg-green-900/20 border-green-500 text-green-800 dark:text-green-200`;
      case 'error':
        return `${baseClasses} bg-red-50 dark:bg-red-900/20 border-red-500 text-red-800 dark:text-red-200`;
      case 'warning':
        return `${baseClasses} bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500 text-yellow-800 dark:text-yellow-200`;
      case 'info':
        return `${baseClasses} bg-blue-50 dark:bg-blue-900/20 border-blue-500 text-blue-800 dark:text-blue-200`;
      default:
        return `${baseClasses} bg-gray-50 dark:bg-gray-900/20 border-gray-500 text-gray-800 dark:text-gray-200`;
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

  getToastTitleClass(type: string): string {
    switch (type) {
      case 'success':
        return 'text-green-800 dark:text-green-200';
      case 'error':
        return 'text-red-800 dark:text-red-200';
      case 'warning':
        return 'text-yellow-800 dark:text-yellow-200';
      case 'info':
        return 'text-blue-800 dark:text-blue-200';
      default:
        return 'text-gray-800 dark:text-gray-200';
    }
  }

  // Action methods
  setPeriod(period: string): void {
    this.selectedPeriod = period;
    this.showToast('info', 'Filter Applied', `Showing data for ${this.getPeriodDisplayName(period)}`);
    
    // Simulate data refresh with shorter loading
    this.isChartLoading = true;
    setTimeout(() => {
      this.isChartLoading = false;
      this.initializeCharts();
    }, 800);
  }

  getPeriodDisplayName(period: string): string {
    switch (period) {
      case 'today': return 'Today';
      case 'this-week': return 'This Week';
      case 'this-month': return 'This Month';
      case 'custom': return 'Custom Range';
      default: return period;
    }
  }

  toggleLiveMode(): void {
    this.isLiveMode = !this.isLiveMode;
    if (this.isLiveMode) {
      this.showToast('success', 'Live Mode', 'Real-time data updates enabled');
    } else {
      this.showToast('info', 'Live Mode', 'Real-time data updates disabled');
    }
  }

  refreshData(): void {
    this.isLoading = true;
    this.isChartLoading = true;
    this.isTableLoading = true;

    this.showToast('info', 'Refreshing', 'Updating reports data...');

    // Refresh for exactly 2 seconds
    setTimeout(() => {
      this.isLoading = false;
      this.isChartLoading = false;
      this.isTableLoading = false;
      this.initializeCharts();
      this.showToast('success', 'Data Refreshed', 'Reports data has been updated');
    }, 2000);
  }

  downloadReport(report: Report): void {
    this.showToast('success', 'Download Started', `Downloading ${report.type}`);
  }

  shareReport(report: Report): void {
    this.showToast('info', 'Share', `Sharing ${report.type}`);
  }

  generateNewReport(): void {
    this.showToast('info', 'Report Generation', 'Starting new report generation...');
  }

  // Helper methods for charts
  getBarWidth(approved: number, rejected: number, pending: number): string {
    return `${approved + rejected + pending}%`;
  }

  getApprovedWidth(approved: number, rejected: number, pending: number): string {
    const total = approved + rejected + pending;
    return `${(approved / total) * 100}%`;
  }

  getRejectedWidth(approved: number, rejected: number, pending: number): string {
    const total = approved + rejected + pending;
    return `${(rejected / total) * 100}%`;
  }

  getPendingWidth(approved: number, rejected: number, pending: number): string {
    const total = approved + rejected + pending;
    return `${(pending / total) * 100}%`;
  }

  // Format currency
  formatCurrency(amount: string): string {
    return amount;
  }
}