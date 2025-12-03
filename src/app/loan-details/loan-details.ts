import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LoanApplication } from '../loan-management/loan-management';

export interface Document {
  id: number;
  name: string;
  type: 'pdf' | 'doc' | 'image' | 'other';
  size: string;
  uploadedDate: string;
  icon: string;
  iconColor: string;
}

export interface Activity {
  id: number;
  action: string;
  description: string;
  timestamp: string;
  user: string;
  status: 'completed' | 'pending' | 'in-progress';
  icon: string;
  iconColor: string;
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
  selector: 'app-loan-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './loan-details.html',
  styleUrls: ['./loan-details.css']
})
export class LoanDetailsComponent implements OnInit {
  // Toast notifications
  toasts: Toast[] = [];
  private toastIdCounter = 0;

  loanApplication: LoanApplication | null = null;
  internalNotes: string = '';

  // Mock documents data
  documents: Document[] = [
    {
      id: 1,
      name: 'Identification_Passport.pdf',
      type: 'pdf',
      size: '1.2 MB',
      uploadedDate: 'Oct 26, 2023',
      icon: 'description',
      iconColor: 'text-red-500'
    },
    {
      id: 2,
      name: 'Proof_of_Income_Payslips.docx',
      type: 'doc',
      size: '450 KB',
      uploadedDate: 'Oct 26, 2023',
      icon: 'article',
      iconColor: 'text-blue-500'
    },
    {
      id: 3,
      name: 'Collateral_Photo.jpg',
      type: 'image',
      size: '3.5 MB',
      uploadedDate: 'Oct 27, 2023',
      icon: 'image',
      iconColor: 'text-green-500'
    },
    {
      id: 4,
      name: 'Bank_Statements_Q3.pdf',
      type: 'pdf',
      size: '2.1 MB',
      uploadedDate: 'Oct 27, 2023',
      icon: 'description',
      iconColor: 'text-red-500'
    }
  ];

  // Mock activity timeline
  activities: Activity[] = [
    {
      id: 1,
      action: 'Application Submitted',
      description: 'by Jane Doe',
      timestamp: 'Oct 26, 2023, 02:30 PM',
      user: 'Jane Doe',
      status: 'completed',
      icon: 'file_present',
      iconColor: 'bg-blue-500'
    },
    {
      id: 2,
      action: 'Verification Completed',
      description: 'by Auto-System',
      timestamp: 'Oct 26, 2023, 02:35 PM',
      user: 'Auto-System',
      status: 'completed',
      icon: 'verified',
      iconColor: 'bg-blue-500'
    },
    {
      id: 3,
      action: 'Risk Assessment Generated',
      description: 'by Auto-System',
      timestamp: 'Oct 26, 2023, 02:40 PM',
      user: 'Auto-System',
      status: 'completed',
      icon: 'monitoring',
      iconColor: 'bg-blue-500'
    },
    {
      id: 4,
      action: 'Pending Approval',
      description: 'Assigned to Mark Johnson',
      timestamp: 'Oct 27, 2023, 09:00 AM',
      user: 'System',
      status: 'pending',
      icon: 'pending_actions',
      iconColor: 'bg-yellow-500'
    }
  ];

  // Mock loan application data (in real app, this would come from a service)
  private mockLoanApplications: LoanApplication[] = [
    {
      id: 1,
      applicationId: '#LN-29384',
      applicantName: 'Jane Doe',
      applicantEmail: 'jane.doe@example.com',
      loanType: 'Personal Loan',
      amount: 25000,
      submittedOn: '2023-10-26',
      status: 'pending',
      purpose: 'Home Renovation',
      termMonths: 60,
      interestRate: 5.9,
      creditScore: 780,
      employmentStatus: 'Software Engineer',
      annualIncome: 95000
    },
    {
      id: 2,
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
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const loanId = this.route.snapshot.paramMap.get('id');
    if (loanId) {
      this.loadLoanApplication(parseInt(loanId));
    }
  }

  private loadLoanApplication(id: number): void {
    const application = this.mockLoanApplications.find(app => app.id === id);
    if (application) {
      this.loanApplication = application;
    } else {
      this.showToast('error', 'Error', 'Loan application not found');
      this.router.navigate(['/loans']);
    }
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
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
      case 'under_review':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300';
    }
  }

  // Action methods
  goBack(): void {
    this.router.navigate(['/loans']);
  }

  approveLoan(): void {
    if (this.loanApplication) {
      this.loanApplication.status = 'approved';
      this.activities.push({
        id: this.activities.length + 1,
        action: 'Loan Approved',
        description: 'by System Administrator',
        timestamp: new Date().toLocaleString('en-US', { 
          year: 'numeric', 
          month: 'short', 
          day: 'numeric', 
          hour: '2-digit', 
          minute: '2-digit' 
        }),
        user: 'System Admin',
        status: 'completed',
        icon: 'check_circle',
        iconColor: 'bg-green-500'
      });
      this.showToast('success', 'Loan Approved', `Loan ${this.loanApplication.applicationId} has been approved successfully`);
    }
  }

  rejectLoan(): void {
    if (this.loanApplication) {
      this.loanApplication.status = 'rejected';
      this.activities.push({
        id: this.activities.length + 1,
        action: 'Loan Rejected',
        description: 'by System Administrator',
        timestamp: new Date().toLocaleString('en-US', { 
          year: 'numeric', 
          month: 'short', 
          day: 'numeric', 
          hour: '2-digit', 
          minute: '2-digit' 
        }),
        user: 'System Admin',
        status: 'completed',
        icon: 'cancel',
        iconColor: 'bg-red-500'
      });
      this.showToast('warning', 'Loan Rejected', `Loan ${this.loanApplication.applicationId} has been rejected`);
    }
  }

  requestMoreInfo(): void {
    this.activities.push({
      id: this.activities.length + 1,
      action: 'More Information Requested',
      description: 'Additional documents required',
      timestamp: new Date().toLocaleString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
      user: 'System Admin',
      status: 'in-progress',
      icon: 'help_outline',
      iconColor: 'bg-blue-500'
    });
    this.showToast('info', 'Information Requested', 'Additional information has been requested from the applicant');
  }

  addComment(): void {
    if (this.internalNotes.trim()) {
      this.activities.push({
        id: this.activities.length + 1,
        action: 'Internal Note Added',
        description: this.internalNotes,
        timestamp: new Date().toLocaleString('en-US', { 
          year: 'numeric', 
          month: 'short', 
          day: 'numeric', 
          hour: '2-digit', 
          minute: '2-digit' 
        }),
        user: 'System Admin',
        status: 'completed',
        icon: 'note',
        iconColor: 'bg-gray-500'
      });
      this.showToast('success', 'Comment Added', 'Internal note has been added successfully');
      this.internalNotes = '';
    }
  }

  viewDocument(document: Document): void {
    this.showToast('info', 'View Document', `Opening ${document.name}`);
    // In real implementation, this would open the document in a viewer
  }

  downloadDocument(document: Document): void {
    this.showToast('success', 'Download Started', `Downloading ${document.name}`);
    // In real implementation, this would trigger file download
  }

  printApplication(): void {
    this.showToast('info', 'Print', 'Preparing application for printing...');
    // In real implementation, this would open print dialog
  }

  exportAsPDF(): void {
    this.showToast('success', 'Export PDF', 'Application exported as PDF successfully');
    // In real implementation, this would generate and download PDF
  }

  contactApplicant(): void {
    if (this.loanApplication) {
      this.showToast('info', 'Contact', `Opening email to ${this.loanApplication.applicantEmail}`);
      // In real implementation, this would open email client
    }
  }

  // Format currency
  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }

  // Format date
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  }
}