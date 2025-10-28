import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../components/sidebar/sidebar';
import { HeaderComponent } from '../components/header/header';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, SidebarComponent, HeaderComponent],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {
  @ViewChild(SidebarComponent) sidebar!: SidebarComponent;

  // Mock data for the dashboard
  stats = [
    { 
      title: 'Total Accounts', 
      value: '1,234,567', 
      icon: 'groups',
      trend: null
    },
    { 
      title: 'Active Users', 
      value: '8,910', 
      icon: 'person',
      trend: null
    },
    { 
      title: 'Total Transactions', 
      value: '$5.6M', 
      icon: 'receipt_long',
      trend: null
    },
    { 
      title: 'Pending Loans', 
      value: '123', 
      icon: 'pending_actions',
      trend: null
    }
  ];

  recentLogins = [
    {
      name: 'Olivia Rhye',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxpLMa6zfsNhxygmw07uodzoCe5JK1wWh1bSA33E93ce9oUqBkgxKUPGxHDUeOZUtsuY5STmwJ4WxVrGtKHIUD3BlaxozgGIrcJeFwo_iaR6TlhItst5_4_pLyZ0LtSNSJmfQcsTHBRhyQudQbUpxg7-MvhgTFPmAI4GyC8hAMBsSDVIIWaxytEEvwRpt7JQpBc_oEKmjHbM67Un1awWFls9u37Jzqp5-qo7rgESRS_QCprRi2PIo6jp3PTQ49o1nqWdIqgP8y8qQ',
      ip: '192.168.1.1',
      location: 'New York, USA',
      timestamp: '2 min ago',
      status: 'Success'
    },
    {
      name: 'Phoenix Baker',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtP0Bvi37WunIOsKhpwoyyeLPkeQb5q7j59uD-HYfgwwkQpCa4iyMB94F497EufHCOO6QjlH3EiZF5w9mcx7OMicZ-1nI3eFzzpZQ9FkQQLlayFd15LUx7roHeMhDg2botUOlpRAE37jZDJMlenjxLw40_TYfP_fk2yk0zfilHqfC6Oa3FjlWyrejEw2RnyPfIgWnCLcyydT6d4R81nSGchyq6fx5TsXO-Sg05Fz0f7imjmSFNpy4V6CKr58CAw4-81h7U1lMoFls',
      ip: '10.0.0.5',
      location: 'London, UK',
      timestamp: '15 min ago',
      status: 'Failed'
    },
    {
      name: 'Lana Steiner',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBb6Si6Xav9NVge-uivZ91UmqmFk8l-NIzI6iy8jeNgayfVF_DYKneKfgz8gespq7XjECS876wRowKpJ6oPtP2VvgvbYyBVV5oOSBlvXRRWUcAw_PlK4Gsnmh0SzpdbZ-7KUEocf55VAQmkAu6Z1VxwLgt905YkCu9iQCs6Q1bPpdqlyqMocxvmHyfpeNGsFq8xiM5_Gswqja9FlfeopWq4CL_P_5nOZ5NQx-OUCGunshbBA_Y8Fid1e3si_kSqB4wZxgy03s2cjek',
      ip: '172.16.0.10',
      location: 'Tokyo, Japan',
      timestamp: '1 hour ago',
      status: 'Success'
    }
  ];

  getStatusClass(status: string): string {
    switch (status) {
      case 'Success':
        return 'bg-success/10 text-success';
      case 'Failed':
        return 'bg-danger/10 text-danger';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }
}