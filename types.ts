
export enum UserRole {
  ADMIN = 'ADMIN',
  WORKER = 'WORKER',
  CUSTOMER = 'CUSTOMER'
}

export enum SubscriptionStatus {
  ACTIVE = 'ACTIVE',
  EXPIRED = 'EXPIRED',
  PENDING = 'PENDING'
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  joinDate: string;
  exitDate?: string;
  isActive: boolean;
  salary?: number;
}

export interface Subscription {
  id: string;
  customerId: string;
  planName: string;
  amount: number;
  durationMonths: number;
  startDate: string;
  endDate: string;
  status: SubscriptionStatus;
}

export interface SalaryPayment {
  id: string;
  workerId: string;
  amount: number;
  paymentDate: string;
  month: string;
}

export interface AttendanceRecord {
  id: string;
  userId: string;
  timestamp: string;
  status: 'IN' | 'OUT';
}

export interface DashboardStats {
  totalCustomers: number;
  activeSubscriptions: number;
  expiredSubscriptions: number;
  totalWorkers: number;
  monthlyRevenue: number;
  yearlyRevenue: number;
  revenueHistory: { month: string; revenue: number }[];
  growthHistory: { month: string; customers: number }[];
}
