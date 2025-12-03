import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarComponent } from '../components/sidebar/sidebar';
import { HeaderComponent } from '../components/header/header';

export interface Account {
  id: number;
  accountNumber: string;
  accountHolder: string;
  accountType: 'Savings' | 'Checking' | 'Investment' | 'Business';
  status: 'active' | 'frozen' | 'pending' | 'blocked';
  balance: number;
  lastActivity: string;
  holderEmail: string;
  openedDate: string;
}

export interface Transaction {
  id: number;
  type: 'deposit' | 'withdrawal' | 'transfer';
  description: string;
  amount: number;
  date: string;
  fromAccount?: string;
  toAccount?: string;
  status: 'completed' | 'pending' | 'failed';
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
  selector: 'app-accounts-transactions',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent, HeaderComponent],
  templateUrl: './accounts-transactions.html',
  styleUrls: ['./accounts-transactions.css']
})
export class AccountsTransactionsComponent {
  @ViewChild(SidebarComponent) sidebar!: SidebarComponent;

  // Toast notifications
  toasts: Toast[] = [];
  private toastIdCounter = 0;

  // Mock accounts data
  accounts: Account[] = [
    {
      id: 1,
      accountNumber: '1002348765',
      accountHolder: 'Eleanor Vance',
      accountType: 'Savings',
      status: 'active',
      balance: 15820.00,
      lastActivity: '2023-10-26',
      holderEmail: 'eleanor.vance@email.com',
      openedDate: '2022-03-15'
    },
    {
      id: 2,
      accountNumber: '1009873451',
      accountHolder: 'Marcus Thorne',
      accountType: 'Checking',
      status: 'active',
      balance: 4350.50,
      lastActivity: '2023-10-26',
      holderEmail: 'marcus.thorne@email.com',
      openedDate: '2021-11-08'
    },
    {
      id: 3,
      accountNumber: '1005671234',
      accountHolder: 'Clara Oswald',
      accountType: 'Investment',
      status: 'frozen',
      balance: 120400.00,
      lastActivity: '2023-09-12',
      holderEmail: 'clara.oswald@email.com',
      openedDate: '2020-07-22'
    },
    {
      id: 4,
      accountNumber: '1003348890',
      accountHolder: 'Arthur Pendelton',
      accountType: 'Checking',
      status: 'pending',
      balance: 0.00,
      lastActivity: '2023-10-25',
      holderEmail: 'arthur.pendelton@email.com',
      openedDate: '2023-10-25'
    },
    {
      id: 5,
      accountNumber: '1001122334',
      accountHolder: 'Sofia Rossi',
      accountType: 'Savings',
      status: 'active',
      balance: 8900.75,
      lastActivity: '2023-10-24',
      holderEmail: 'sofia.rossi@email.com',
      openedDate: '2022-09-30'
    },
    {
      id: 6,
      accountNumber: '1004455667',
      accountHolder: 'James Wilson',
      accountType: 'Business',
      status: 'active',
      balance: 25430.25,
      lastActivity: '2023-10-27',
      holderEmail: 'james.wilson@email.com',
      openedDate: '2021-05-14'
    },
    {
      id: 7,
      accountNumber: '1007788990',
      accountHolder: 'Lisa Park',
      accountType: 'Savings',
      status: 'blocked',
      balance: 12500.00,
      lastActivity: '2023-08-15',
      holderEmail: 'lisa.park@email.com',
      openedDate: '2022-12-01'
    },
    {
      id: 8,
      accountNumber: '1009900112',
      accountHolder: 'Robert Chen',
      accountType: 'Investment',
      status: 'active',
      balance: 87500.80,
      lastActivity: '2023-10-26',
      holderEmail: 'robert.chen@email.com',
      openedDate: '2020-02-18'
    }
  ];

  // Mock transactions data
  transactions: Transaction[] = [
    {
      id: 1,
      type: 'deposit',
      description: 'From M. Thorne',
      amount: 1200.00,
      date: '2023-10-26 14:30:00',
      fromAccount: '1009873451',
      toAccount: '1002348765',
      status: 'completed'
    },
    {
      id: 2,
      type: 'withdrawal',
      description: 'ATM #4321',
      amount: -250.00,
      date: '2023-10-26 11:15:00',
      fromAccount: '1009873451',
      status: 'completed'
    },
    {
      id: 3,
      type: 'transfer',
      description: 'To S. Rossi',
      amount: -500.00,
      date: '2023-10-25 16:45:00',
      fromAccount: '1002348765',
      toAccount: '1001122334',
      status: 'completed'
    },
    {
      id: 4,
      type: 'deposit',
      description: 'From E. Vance',
      amount: 850.50,
      date: '2023-10-25 09:20:00',
      fromAccount: '1002348765',
      toAccount: '1009873451',
      status: 'completed'
    },
    {
      id: 5,
      type: 'deposit',
      description: 'Salary Deposit',
      amount: 3200.00,
      date: '2023-10-24 08:00:00',
      toAccount: '1004455667',
      status: 'completed'
    }
  ];

  // Filter and search properties
  searchTerm: string = '';
  statusFilter: string = 'all';
  typeFilter: string = 'all';
  currentPage: number = 1;
  itemsPerPage: number = 5;

  // Modal properties
  showAddAccountModal: boolean = false;
  showActionMenu: { [key: number]: boolean } = {};
  selectedAccount: Account | null = null;

  // New account form
  newAccount = {
    accountHolder: '',
    holderEmail: '',
    accountType: 'Savings' as 'Savings' | 'Checking' | 'Investment' | 'Business',
    initialBalance: 0
  };

  // Stats
  get stats() {
    const totalAccounts = this.accounts.length;
    const activeAccounts = this.accounts.filter(acc => acc.status === 'active').length;
    const pendingAccounts = this.accounts.filter(acc => acc.status === 'pending').length;
    const totalBalance = this.accounts.reduce((sum, acc) => sum + acc.balance, 0);

    return {
      totalAccounts,
      activeAccounts,
      pendingAccounts,
      totalBalance
    };
  }

  // Top 5 accounts by balance
  get topAccounts() {
    return [...this.accounts]
      .sort((a, b) => b.balance - a.balance)
      .slice(0, 5);
  }

  // Filtered accounts
  get filteredAccounts() {
    let filtered = this.accounts;

    // Apply search filter
    if (this.searchTerm) {
      filtered = filtered.filter(account => 
        account.accountHolder.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        account.accountNumber.includes(this.searchTerm) ||
        account.holderEmail.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (this.statusFilter !== 'all') {
      filtered = filtered.filter(account => account.status === this.statusFilter);
    }

    // Apply type filter
    if (this.typeFilter !== 'all') {
      filtered = filtered.filter(account => account.accountType === this.typeFilter);
    }

    return filtered;
  }

  // Paginated accounts
  get paginatedAccounts() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredAccounts.slice(startIndex, startIndex + this.itemsPerPage);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredAccounts.length / this.itemsPerPage);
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
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'frozen':
        return 'bg-gray-200 text-gray-800 dark:bg-gray-600 dark:text-gray-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'blocked':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  }

  // Transaction type classes
  getTransactionClass(type: string): string {
    switch (type) {
      case 'deposit':
        return 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300';
      case 'withdrawal':
        return 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300';
      case 'transfer':
        return 'bg-blue-100 dark:bg-primary/20 text-primary dark:text-blue-300';
      default:
        return 'bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-300';
    }
  }

  getTransactionIcon(type: string): string {
    switch (type) {
      case 'deposit':
        return 'south_west';
      case 'withdrawal':
        return 'north_east';
      case 'transfer':
        return 'swap_horiz';
      default:
        return 'payments';
    }
  }

  // Action menu methods
  toggleActionMenu(accountId: number, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    
    // Close all other menus
    Object.keys(this.showActionMenu).forEach(key => {
      this.showActionMenu[+key] = false;
    });
    
    this.showActionMenu[accountId] = !this.showActionMenu[accountId];
  }

  closeAllMenus(): void {
    this.showActionMenu = {};
  }

  // Account actions
  activateAccount(account: Account): void {
    account.status = 'active';
    this.showToast('success', 'Account Activated', `${account.accountHolder}'s account has been activated`);
    this.closeAllMenus();
  }

  freezeAccount(account: Account): void {
    account.status = 'frozen';
    this.showToast('warning', 'Account Frozen', `${account.accountHolder}'s account has been frozen`);
    this.closeAllMenus();
  }

  blockAccount(account: Account): void {
    account.status = 'blocked';
    this.showToast('error', 'Account Blocked', `${account.accountHolder}'s account has been blocked`);
    this.closeAllMenus();
  }

  deleteAccount(account: Account): void {
    if (confirm(`Are you sure you want to delete account ${account.accountNumber}? This action cannot be undone.`)) {
      this.accounts = this.accounts.filter(acc => acc.id !== account.id);
      this.showToast('success', 'Account Deleted', `Account ${account.accountNumber} has been deleted`);
    }
    this.closeAllMenus();
  }

  viewAccountDetails(account: Account): void {
    this.showToast('info', 'Account Details', `Viewing details for ${account.accountHolder}`);
    this.closeAllMenus();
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

  // Toolbar actions
  downloadAccounts(): void {
    this.showToast('success', 'Export Complete', 'Accounts data has been exported successfully');
  }

  refreshAccounts(): void {
    this.showToast('info', 'Data Refreshed', 'Accounts data has been refreshed');
  }

  // Add new account
  openAddAccountModal(): void {
    this.showAddAccountModal = true;
    this.newAccount = {
      accountHolder: '',
      holderEmail: '',
      accountType: 'Savings',
      initialBalance: 0
    };
  }

  closeAddAccountModal(): void {
    this.showAddAccountModal = false;
  }

  addAccount(): void {
    if (this.newAccount.accountHolder && this.newAccount.holderEmail) {
      const newAccount: Account = {
        id: this.accounts.length + 1,
        accountNumber: this.generateAccountNumber(),
        accountHolder: this.newAccount.accountHolder,
        holderEmail: this.newAccount.holderEmail,
        accountType: this.newAccount.accountType,
        status: 'pending',
        balance: this.newAccount.initialBalance,
        lastActivity: new Date().toISOString().split('T')[0],
        openedDate: new Date().toISOString().split('T')[0]
      };

      this.accounts.unshift(newAccount);
      this.closeAddAccountModal();
      this.showToast('success', 'Account Created', `New ${this.newAccount.accountType} account created for ${this.newAccount.accountHolder}`);
    } else {
      this.showToast('error', 'Validation Error', 'Please fill in all required fields');
    }
  }

  generateAccountNumber(): string {
    return '100' + Math.floor(1000000 + Math.random() * 9000000).toString();
  }

  // Clear filters
  clearFilters(): void {
    this.searchTerm = '';
    this.statusFilter = 'all';
    this.typeFilter = 'all';
    this.currentPage = 1;
    this.showToast('info', 'Filters Cleared', 'All filters have been cleared');
  }

  // Format currency
  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }

  // Format transaction amount
  formatTransactionAmount(amount: number): string {
    const formatted = this.formatCurrency(Math.abs(amount));
    return amount >= 0 ? `+${formatted}` : `-${formatted}`;
  }
}