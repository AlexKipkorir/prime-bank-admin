import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarComponent } from '../components/sidebar/sidebar';
import { HeaderComponent } from '../components/header/header';

export interface User {
  id: number;
  name: string;
  email: string;
  avatar: string;
  status: 'active' | 'suspended' | 'pending';
  role: string;
  lastLogin: string;
  joinDate: string;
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
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent, HeaderComponent],
  templateUrl: './user-management.html',
  styleUrls: ['./user-management.css']
})
export class UserManagementComponent {
  @ViewChild(SidebarComponent) sidebar!: SidebarComponent;

  // Toast notifications
  toasts: Toast[] = [];
  private toastIdCounter = 0;

  // Mock data
  users: User[] = [
    {
      id: 1,
      name: 'Olivia Rhye',
      email: 'olivia@primebank.com',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDANN3aXMHS8hB9PFufSsTodc4NYjhWx74vx6k1QVFVeZF-vY48ZgUd6Kfh9yXxMyKNa3xYtsloWr6_CDGhHOWHFjZIkV_szdeLNGmbEL8Z1r5y2bLKGuZr4RBVjyOSij-glvwog2jfDCkybCh71xK303pZxf0z3VxY1b1-XgsXcZ_uLxSSU9GtwyuG5oQNAvlsIGng630E9NiePkXMr5ONgAINxScStKPb-XTYU8-w-oI1Jw2NOgfmk25qAIbmiEAU5ZpfKSbTRdg',
      status: 'active',
      role: 'Administrator',
      lastLogin: 'Jan 20, 2024',
      joinDate: 'Jan 15, 2024'
    },
    {
      id: 2,
      name: 'Phoenix Baker',
      email: 'phoenix@primebank.com',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgXIb2d-wH3Sl7X0ZOMF7OXRdqOjBIpIG8qNbkHseubAbXhpl-_b9rliscW9hm-LkmbLmYmSF3rd3tXDMAIqfaXficb4sQbEhBjeMj-unGtqA07UkIk388HHVuWko0P4k6co45AN21w-_JohvZLiSA2iR9aQYtXqb5K_G7A4y7IwRVDipaFUgf-D7XLsFstwz8zURRwg0aAl9VVS7MWunxwbYdoRuj6ci0U3TAuOPxeWx0UG9s0Jxgy9lovLkCyVHhnPO6GGvoU5w',
      status: 'active',
      role: 'Manager',
      lastLogin: 'Jan 19, 2024',
      joinDate: 'Jan 10, 2024'
    },
    {
      id: 3,
      name: 'Lana Steiner',
      email: 'lana@primebank.com',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBICaXzX5DJKUrCcGX_T6k0Tg6ntH94wZbxydEr9lPQfnVk4xjEgBxjELwcIDAzcdX4nJjXHQHlgPFncd_Q0g6R2DSBw_LYpgocw1j9z-WJcw7pZFHlaF_-x4K8-06hKlWRoczWcgZb7LGzFDpTFcMkQIbc1NK5xmdB57gfOfQNzqRvdqE7sYJIj-dcGryCbn9epVjghGjrhnvReTahx3QS8r3KDI2A8qLvC0qj0uhK24NECMoXq41RqNG_6OfJU_2jzmLaTRqnTaU',
      status: 'suspended',
      role: 'Analyst',
      lastLogin: 'Jan 15, 2024',
      joinDate: 'Dec 20, 2023'
    },
    {
      id: 4,
      name: 'Demi Wilkinson',
      email: 'demi@primebank.com',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBs6l65fZyRzkIzGtVkQaEOChPJMShienwp4__hK2ghk3PUy6r9ds6GEuZXwGmPTNkRlgXoZr5Hpw3NqOyRvy7J4T3xeqxnhrzZWGZhrAyS6fQk_MLyQ10WDhcX-Q6wP-D55FDWGIeXbGYnpebrgFgrzLKfLUQljlDAq5WydAl5YRx7QJYk35oXh3U0_YSIV8uEBW891YkHMoauwpPYfm-VpkUMkiWAnzY1e1TX4k7ttJv9Cb6FB0w805y66KA3-yI8PJAfYgTZRSA',
      status: 'pending',
      role: 'Analyst',
      lastLogin: 'Jan 18, 2024',
      joinDate: 'Jan 18, 2024'
    }
  ];

  // Filter and search properties
  searchTerm: string = '';
  statusFilter: string = 'all';
  roleFilter: string = 'all';

  // Pagination properties
  currentPage: number = 1;
  itemsPerPage: number = 5;
  totalPages: number = 1;

  // Modal properties
  showAddUserModal: boolean = false;
  newUser = {
    name: '',
    email: '',
    role: 'Analyst',
    status: 'pending'
  };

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

    // Auto remove after duration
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

  // Stats
  get stats() {
    const totalUsers = this.users.length;
    const activeUsers = this.users.filter(user => user.status === 'active').length;
    const pendingUsers = this.users.filter(user => user.status === 'pending').length;
    const suspendedUsers = this.users.filter(user => user.status === 'suspended').length;

    return {
      totalUsers,
      activeUsers,
      pendingUsers,
      suspendedUsers
    };
  }

  // Filtered users
  get filteredUsers() {
    let filtered = this.users;

    // Apply search filter
    if (this.searchTerm) {
      filtered = filtered.filter(user => 
        user.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.role.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (this.statusFilter !== 'all') {
      filtered = filtered.filter(user => user.status === this.statusFilter);
    }

    // Apply role filter
    if (this.roleFilter !== 'all') {
      filtered = filtered.filter(user => user.role === this.roleFilter);
    }

    // Update pagination
    this.totalPages = Math.ceil(filtered.length / this.itemsPerPage);
    
    // Apply pagination
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return filtered.slice(startIndex, startIndex + this.itemsPerPage);
  }

  // Status badge classes
  getStatusClass(status: string): string {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'suspended':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  }

  // Status dot classes
  getStatusDotClass(status: string): string {
    switch (status) {
      case 'active':
        return 'bg-green-500';
      case 'suspended':
        return 'bg-red-500';
      case 'pending':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-500';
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
  editUser(user: User): void {
    this.showToast('info', 'Edit User', `Editing user: ${user.name}`);
    // In real implementation, open edit modal/form
  }

  toggleUserStatus(user: User): void {
    if (user.status === 'active') {
      user.status = 'suspended';
      this.showToast('warning', 'User Suspended', `${user.name} has been suspended`);
    } else {
      user.status = 'active';
      this.showToast('success', 'User Activated', `${user.name} has been activated`);
    }
  }

  deleteUser(user: User): void {
    if (confirm(`Are you sure you want to delete ${user.name}?`)) {
      this.users = this.users.filter(u => u.id !== user.id);
      this.showToast('success', 'User Deleted', `${user.name} has been deleted successfully`);
    }
  }

  // Toolbar actions
  downloadUsers(): void {
    this.showToast('success', 'Download Complete', 'Users data downloaded successfully!');
    // In real implementation, generate and download CSV/Excel
  }

  refreshUsers(): void {
    // Simulate API refresh
    this.showToast('info', 'Data Refreshed', 'Users data has been refreshed');
    // In real implementation, call API to refresh data
  }

  // Add new user
  openAddUserModal(): void {
    this.showAddUserModal = true;
    this.newUser = { name: '', email: '', role: 'Analyst', status: 'pending' };
  }

  closeAddUserModal(): void {
    this.showAddUserModal = false;
  }

  addUser(): void {
    if (this.newUser.name && this.newUser.email) {
      const newUser: User = {
        id: this.users.length + 1,
        name: this.newUser.name,
        email: this.newUser.email,
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAaXypaXxgFHrWgmSonFTAEwna6u9svx2rE6F882yap_akitZcaE8DRv1ZZyW25AHZ4qQkAROVPjDKvPX7TSv034OPtjngs4I2rq4UGRxRZktqsFCmkwhlW8Cz1S8rEcQuKpWqWhTs7L3KWhxtZgxTeHC9Q9Ip6Xb8N0oNJOrEfsMsaaeC1FjcPVq2L-7wOnV9Xz5LiUVIom8KYxZpgmFAj16cOPH_hbDoRmRth4_CfcVzPZjComOh8q_i7lBBmFNZFR6RW5JOU2S0',
        status: this.newUser.status as any,
        role: this.newUser.role,
        lastLogin: 'Never',
        joinDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };

      this.users.unshift(newUser);
      this.closeAddUserModal();
      this.showToast('success', 'User Added', `${newUser.name} has been added successfully!`);
    } else {
      this.showToast('error', 'Validation Error', 'Please fill in all required fields');
    }
  }

  // Clear filters
  clearFilters(): void {
    this.searchTerm = '';
    this.statusFilter = 'all';
    this.roleFilter = 'all';
    this.currentPage = 1;
    this.showToast('info', 'Filters Cleared', 'All filters have been cleared');
  }
}