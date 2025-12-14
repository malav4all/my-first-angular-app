import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface User {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  contactNo: string;
  account: {
    accountName: string;
    accountId: string;
    clientId: string;
    noOfDevices: number;
    subscriptionType: string;
    status: string;
    client: {
      name: string;
      email: string;
      contactNo: string;
      stateName: string;
      cityName: string;
    };
  };
  role: {
    name: string;
    modulePermissions: any[];
  };
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class DashboardComponent implements OnInit {
  user: User | null = null;
  greeting: string = '';
  currentDate: Date = new Date();

  // Stats cards
  stats = [
    { title: 'Total Devices', value: '0', icon: '📱', color: 'from-blue-500 to-blue-600' },
    { title: 'Active Users', value: '0', icon: '👥', color: 'from-green-500 to-green-600' },
    { title: 'Modules Access', value: '0', icon: '🔐', color: 'from-purple-500 to-purple-600' },
    {
      title: 'Account Status',
      value: 'Active',
      icon: '✅',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  // Quick actions
  quickActions = [
    { title: 'Users', icon: '👤', route: '/users', description: 'Manage users' },
    { title: 'Devices', icon: '📱', route: '/devices', description: 'Device management' },
    { title: 'Vehicles', icon: '🚗', route: '/vehicles', description: 'Vehicle tracking' },
    { title: 'Reports', icon: '📊', route: '/reports', description: 'View reports' },
    { title: 'Drivers', icon: '👨‍✈️', route: '/drivers', description: 'Driver management' },
    { title: 'Settings', icon: '⚙️', route: '/settings', description: 'System settings' },
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadUserData();
    this.setGreeting();
  }

  loadUserData() {
    // Get user data from localStorage
    const userData = localStorage.getItem('userData');

    if (userData) {
      const parsedData = JSON.parse(userData);
      this.user = parsedData.user;

      // Update stats
      if (this.user) {
        this.stats[0].value = this.user.account.noOfDevices.toString();
        this.stats[2].value = this.user.role.modulePermissions.length.toString();
        this.stats[3].value =
          this.user.account.status.charAt(0).toUpperCase() + this.user.account.status.slice(1);
      }
    } else {
      // If no user data, redirect to login
      this.router.navigate(['/login']);
    }
  }

  setGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) {
      this.greeting = 'Good Morning';
    } else if (hour < 17) {
      this.greeting = 'Good Afternoon';
    } else {
      this.greeting = 'Good Evening';
    }
  }

  logout() {
    localStorage.removeItem('userData');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    this.router.navigate(['/login']);
  }

  navigateTo(route: string) {
    // For now, just log the route
    console.log('Navigate to:', route);
    // You can implement actual navigation later
    // this.router.navigate([route]);
  }
}
