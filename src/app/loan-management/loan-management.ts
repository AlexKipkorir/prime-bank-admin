import { Component, ViewChild, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SidebarComponent } from '../components/sidebar/sidebar';
import { HeaderComponent } from '../components/header/header';

export interface LoanApplication {
  id: number;
  applicationId: string;
  applicantName: string;
  applicantEmail: string;
  loanType: 'Personal Loan' | 'Mortgage' | 'Auto Loan' | 'Business Loan' | 'Education Loan';
  amount: number;
  submittedOn: string;
  status: 'pending' | 'approved' | 'rejected' | 'under_review';
  purpose?: string;
  termMonths?: number;
  interestRate?: number;
  creditScore?: number;
  employmentStatus?: string;
  annualIncome?: number;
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
  selector: 'app-loan-management',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent, HeaderComponent],
  templateUrl: './loan-management.html',
  styleUrls: ['./loan-management.css']
})
export class LoanManagementComponent {
  @ViewChild(SidebarComponent) sidebar!: SidebarComponent;

  // Toast notifications
  toasts: Toast[] = [];
  private toastIdCounter = 0;

  // Screen size detection
  isMobile = false;
  isTablet = false;

  // Mock loan applications data
  loanApplications: LoanApplication[] = [
    {
      id: 1,
      applicationId: '#85372',
      applicantName: 'Olivia Rhye',
      applicantEmail: 'olivia.rhye@email.com',
      loanType: 'Personal Loan',
      amount: 15000,
      submittedOn: '2023-10-12',
      status: 'approved',
      purpose: 'Home Renovation',
      termMonths: 36,
      interestRate: 7.5,
      creditScore: 780,
      employmentStatus: 'Employed',
      annualIncome: 85000
    },
    {
      id: 2,
      applicationId: '#85371',
      applicantName: 'Liam Smith',
      applicantEmail: 'liam.smith@email.com',
      loanType: 'Mortgage',
      amount: 250000,
      submittedOn: '2023-10-11',
      status: 'rejected',
      purpose: 'Home Purchase',
      termMonths: 360,
      interestRate: 6.2,
      creditScore: 720,
      employmentStatus: 'Self-Employed',
      annualIncome: 120000
    },
    {
      id: 3,
      applicationId: '#85370',
      applicantName: 'Emma Johnson',
      applicantEmail: 'emma.johnson@email.com',
      loanType: 'Auto Loan',
      amount: 30000,
      submittedOn: '2023-10-10',
      status: 'pending',
      purpose: 'Car Purchase',
      termMonths: 60,
      interestRate: 5.8,
      creditScore: 690,
      employmentStatus: 'Employed',
      annualIncome: 65000
    },
    {
      id: 4,
      applicationId: '#85369',
      applicantName: 'Noah Brown',
      applicantEmail: 'noah.brown@email.com',
      loanType: 'Business Loan',
      amount: 75000,
      submittedOn: '2023-10-09',
      status: 'under_review',
      purpose: 'Business Expansion',
      termMonths: 84,
      interestRate: 8.1,
      creditScore: 710,
      employmentStatus: 'Business Owner',
      annualIncome: 95000
    },
    {
      id: 5,
      applicationId: '#85368',
      applicantName: 'Ava Davis',
      applicantEmail: 'ava.davis@email.com',
      loanType: 'Education Loan',
      amount: 45000,
      submittedOn: '2023-10-08',
      status: 'approved',
      purpose: 'Graduate Studies',
      termMonths: 120,
      interestRate: 6.5,
      creditScore: 760,
      employmentStatus: 'Student',
      annualIncome: 25000
    },
    {
      id: 6,
      applicationId: '#85367',
      applicantName: 'William Wilson',
      applicantEmail: 'william.wilson@email.com',
      loanType: 'Personal Loan',
      amount: 12000,
      submittedOn: '2023-10-07',
      status: 'rejected',
      purpose: 'Debt Consolidation',
      termMonths: 24,
      interestRate: 9.2,
      creditScore: 640,
      employmentStatus: 'Employed',
      annualIncome: 55000
    },
    {
      id: 7,
      applicationId: '#85366',
      applicantName: 'Sophia Martinez',
      applicantEmail: 'sophia.martinez@email.com',
      loanType: 'Auto Loan',
      amount: 28000,
      submittedOn: '2023-10-06',
      status: 'pending',
      purpose: 'Vehicle Upgrade',
      termMonths: 48,
      interestRate: 5.5,
      creditScore: 730,
      employmentStatus: 'Employed',
      annualIncome: 72000
    },
    {
      id: 8,
      applicationId: '#85365',
      applicantName: 'James Taylor',
      applicantEmail: 'james.taylor@email.com',
      loanType: 'Business Loan',
      amount: 100000,
      submittedOn: '2023-10-05',
      status: 'under_review',
      purpose: 'Startup Funding',
      termMonths: 96,
      interestRate: 7.8,
      creditScore: 680,
      employmentStatus: 'Business Owner',
      annualIncome: 80000
    }
  ];

  // Filter and search properties
  searchTerm: string = '';
  statusFilter: string = 'all';
  typeFilter: string = 'all';
  currentPage: number = 1;
  itemsPerPage: number = 5;
  activeTab: string = 'all';

  constructor(private router: Router) {
    this.checkScreenSize();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.checkScreenSize();
  }

  private checkScreenSize() {
    this.isMobile = window.innerWidth < 768;
    this.isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
  }

  // Stats
  get stats() {
    const totalApplications = this.loanApplications.length;
    const pendingApplications = this.loanApplications.filter(app => app.status === 'pending').length;
    const approvedApplications = this.loanApplications.filter(app => app.status === 'approved').length;
    const rejectedApplications = this.loanApplications.filter(app => app.status === 'rejected').length;

    return {
      totalApplications,
      pendingApplications,
      approvedApplications,
      rejectedApplications
    };
  }

  // Filtered applications based on active tab and filters
  get filteredApplications() {
    let filtered = this.loanApplications;

    // Apply tab filter
    switch (this.activeTab) {
      case 'pending':
        filtered = filtered.filter(app => app.status === 'pending');
        break;
      case 'approved':
        filtered = filtered.filter(app => app.status === 'approved');
        break;
      case 'rejected':
        filtered = filtered.filter(app => app.status === 'rejected');
        break;
      case 'under_review':
        filtered = filtered.filter(app => app.status === 'under_review');
        break;
    }

    // Apply search filter
    if (this.searchTerm) {
      filtered = filtered.filter(application => 
        application.applicantName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        application.applicationId.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        application.applicantEmail.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        application.loanType.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (this.statusFilter !== 'all') {
      filtered = filtered.filter(application => application.status === this.statusFilter);
    }

    // Apply type filter
    if (this.typeFilter !== 'all') {
      filtered = filtered.filter(application => application.loanType === this.typeFilter);
    }

    return filtered;
  }

  // Paginated applications
  get paginatedApplications() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredApplications.slice(startIndex, startIndex + this.itemsPerPage);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredApplications.length / this.itemsPerPage);
  }

  get showingRange(): string {
    const start = (this.currentPage - 1) * this.itemsPerPage + 1;
    const end = Math.min(this.currentPage * this.itemsPerPage, this.filteredApplications.length);
    return `Showing ${start} to ${end} of ${this.filteredApplications.length} results`;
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

  // Status badge classes
  getStatusClass(status: string): string {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
      case 'rejected':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300';
      case 'pending':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300';
      case 'under_review':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300';
    }
  }

  // Helper methods for responsive display
  getShortLoanType(loanType: string): string {
    const typeMap: { [key: string]: string } = {
      'Personal Loan': 'Personal',
      'Mortgage': 'Mortgage',
      'Auto Loan': 'Auto',
      'Business Loan': 'Business',
      'Education Loan': 'Education'
    };
    return typeMap[loanType] || loanType;
  }

  getShortStatus(status: string): string {
    const statusMap: { [key: string]: string } = {
      'approved': 'Appr',
      'rejected': 'Rej',
      'pending': 'Pend',
      'under_review': 'Review'
    };
    return statusMap[status] || status;
  }

  getShortDate(date: string): string {
    // Convert "2023-10-12" to "10/12"
    const parts = date.split('-');
    if (parts.length === 3) {
      return `${parts[1]}/${parts[2]}`;
    }
    return date;
  }

  formatCompactCurrency(amount: number): string {
    if (amount >= 1000000) {
      return '$' + (amount / 1000000).toFixed(1) + 'M';
    } else if (amount >= 1000) {
      return '$' + (amount / 1000).toFixed(0) + 'K';
    }
    return this.formatCurrency(amount);
  }

  // Tab management
  setActiveTab(tab: string): void {
    this.activeTab = tab;
    this.currentPage = 1;
    this.showToast('info', 'Filter Applied', `Showing ${this.getTabDisplayName(tab)} applications`);
  }

  getTabDisplayName(tab: string): string {
    switch (tab) {
      case 'all': return 'All';
      case 'pending': return 'Pending Review';
      case 'approved': return 'Approved';
      case 'rejected': return 'Rejected';
      case 'under_review': return 'Under Review';
      default: return tab;
    }
  }

  // Pagination methods
  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  goToPage(page: number): void {
    this.currentPage = page;
  }

  // Action methods
  viewDetails(application: LoanApplication): void {
  this.router.navigate(['/loan-details', application.id]);
 }

  approveApplication(application: LoanApplication): void {
    application.status = 'approved';
    this.showToast('success', 'Application Approved', `${application.applicationId} has been approved`);
  }

  rejectApplication(application: LoanApplication): void {
    application.status = 'rejected';
    this.showToast('warning', 'Application Rejected', `${application.applicationId} has been rejected`);
  }

  putUnderReview(application: LoanApplication): void {
    application.status = 'under_review';
    this.showToast('info', 'Under Review', `${application.applicationId} is now under review`);
  }

  // Toolbar actions
  exportApplications(): void {
    this.showToast('success', 'Export Complete', 'Loan applications data has been exported successfully');
  }

  refreshApplications(): void {
    this.showToast('info', 'Data Refreshed', 'Loan applications data has been refreshed');
  }

  // Clear filters
  clearFilters(): void {
    this.searchTerm = '';
    this.statusFilter = 'all';
    this.typeFilter = 'all';
    this.currentPage = 1;
    this.activeTab = 'all';
    this.showToast('info', 'Filters Cleared', 'All filters have been cleared');
  }

  // Format currency
  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }

  // Generate page numbers for pagination
  get pageNumbers(): number[] {
    const pages = [];
    const total = this.totalPages;
    const current = this.currentPage;
    
    if (total <= 7) {
      for (let i = 1; i <= total; i++) {
        pages.push(i);
      }
    } else {
      if (current <= 4) {
        for (let i = 1; i <= 5; i++) {
          pages.push(i);
        }
        pages.push(-1); // Ellipsis
        pages.push(total);
      } else if (current >= total - 3) {
        pages.push(1);
        pages.push(-1); // Ellipsis
        for (let i = total - 4; i <= total; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push(-1); // Ellipsis
        for (let i = current - 1; i <= current + 1; i++) {
          pages.push(i);
        }
        pages.push(-1); // Ellipsis
        pages.push(total);
      }
    }
    
    return pages;
  }
}