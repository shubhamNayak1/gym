
import { 
  User, UserRole, Subscription, SubscriptionStatus, 
  SalaryPayment, DashboardStats, AttendanceRecord 
} from '../types';

// Initial Mock Data
let users: User[] = [
  { id: '1', name: 'Rajesh Sharma', email: 'admin@gym.com', phone: '9876543210', role: UserRole.ADMIN, joinDate: '2023-01-15', isActive: true },
  { id: '2', name: 'Anjali Gupta', email: 'worker@gym.com', phone: '9876543211', role: UserRole.WORKER, joinDate: '2023-05-10', isActive: true, salary: 15000 },
  { id: '3', name: 'Vikram Singh', email: 'customer1@gym.com', phone: '9876543212', role: UserRole.CUSTOMER, joinDate: '2024-01-01', isActive: true },
  { id: '4', name: 'Priya Verma', email: 'customer2@gym.com', phone: '9876543213', role: UserRole.CUSTOMER, joinDate: '2024-02-15', isActive: true },
  { id: '5', name: 'Arjun Reddy', email: 'worker2@gym.com', phone: '9876543214', role: UserRole.WORKER, joinDate: '2023-08-20', isActive: true, salary: 18000 },
];

let subscriptions: Subscription[] = [
  { id: 's1', customerId: '3', planName: 'Annual Pro', amount: 12000, durationMonths: 12, startDate: '2024-01-01', endDate: '2025-01-01', status: SubscriptionStatus.ACTIVE },
  { id: 's2', customerId: '4', planName: 'Quarterly', amount: 3500, durationMonths: 3, startDate: '2024-03-01', endDate: '2024-06-01', status: SubscriptionStatus.ACTIVE },
  { id: 's3', customerId: '3', planName: 'Monthly', amount: 1500, durationMonths: 1, startDate: '2024-05-01', endDate: '2024-06-01', status: SubscriptionStatus.ACTIVE },
];

let salaries: SalaryPayment[] = [
  { id: 'sal1', workerId: '2', amount: 15000, paymentDate: '2024-05-01', month: 'April 2024' },
  { id: 'sal2', workerId: '5', amount: 18000, paymentDate: '2024-05-01', month: 'April 2024' },
  { id: 'sal3', workerId: '2', amount: 15000, paymentDate: '2024-02-01', month: 'January 2024' },
];

let attendance: AttendanceRecord[] = [
  { id: 'att1', userId: '3', timestamp: '2024-05-20T08:00:00Z', status: 'IN' },
  { id: 'att2', userId: '3', timestamp: '2024-05-20T09:30:00Z', status: 'OUT' },
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  // Auth
  login: async (email: string) => {
    await delay(500);
    const user = users.find(u => u.email === email);
    if (!user) throw new Error('User not found');
    return user;
  },

  // Users
  getUsers: async () => {
    await delay(300);
    return [...users];
  },
  createUser: async (userData: Partial<User>) => {
    await delay(500);
    const newUser = { ...userData, id: Math.random().toString(36).substr(2, 9), isActive: true } as User;
    users.push(newUser);
    return newUser;
  },
  updateUser: async (id: string, userData: Partial<User>) => {
    await delay(400);
    users = users.map(u => u.id === id ? { ...u, ...userData } : u);
    return users.find(u => u.id === id);
  },

  // Subscriptions
  getSubscriptions: async () => {
    await delay(300);
    return [...subscriptions];
  },
  getSubscriptionByCustomerId: async (customerId: string) => {
    await delay(100);
    return subscriptions.find(s => s.customerId === customerId);
  },
  extendSubscription: async (id: string, months: number) => {
    await delay(500);
    subscriptions = subscriptions.map(s => {
      if (s.id === id) {
        const currentEndDate = new Date(s.endDate);
        const newEndDate = new Date(currentEndDate.setMonth(currentEndDate.getMonth() + months));
        return {
          ...s,
          endDate: newEndDate.toISOString().split('T')[0],
          status: SubscriptionStatus.ACTIVE,
          durationMonths: s.durationMonths + months
        };
      }
      return s;
    });
    return subscriptions.find(s => s.id === id);
  },

  // Salaries
  getSalaries: async () => {
    await delay(300);
    return [...salaries];
  },
  getSalariesByWorkerId: async (workerId: string) => {
    await delay(200);
    return salaries.filter(s => s.workerId === workerId);
  },
  paySalary: async (payment: Partial<SalaryPayment>) => {
    await delay(500);
    const newPayment = { ...payment, id: Math.random().toString(36).substr(2, 9) } as SalaryPayment;
    salaries.push(newPayment);
    return newPayment;
  },

  // Dashboard & Reports Filtering
  getReportData: async (period: string) => {
    await delay(500);
    // period examples: "Q1 2024", "Q2 2024", "Q4 2023"
    const [q, yearStr] = period.split(' ');
    const year = parseInt(yearStr);
    
    let monthRange: number[] = [];
    if (q === 'Q1') monthRange = [0, 1, 2];
    if (q === 'Q2') monthRange = [3, 4, 5];
    if (q === 'Q3') monthRange = [6, 7, 8];
    if (q === 'Q4') monthRange = [9, 10, 11];

    const filteredSubs = subscriptions.filter(s => {
      const d = new Date(s.startDate);
      return d.getFullYear() === year && monthRange.includes(d.getMonth());
    });

    const filteredSalaries = salaries.filter(s => {
      const d = new Date(s.paymentDate);
      return d.getFullYear() === year && monthRange.includes(d.getMonth());
    });

    return {
      subscriptions: filteredSubs,
      salaries: filteredSalaries,
      users: [...users]
    };
  },

  getDashboardStats: async (period: string = 'Q2 2024'): Promise<DashboardStats> => {
    await delay(600);
    const activeSubs = subscriptions.filter(s => s.status === SubscriptionStatus.ACTIVE);
    const multiplier = period === 'Q2 2024' ? 1 : period === 'Q1 2024' ? 0.75 : 1.15;

    return {
      totalCustomers: users.filter(u => u.role === UserRole.CUSTOMER).length,
      activeSubscriptions: activeSubs.length,
      expiredSubscriptions: subscriptions.filter(s => s.status === SubscriptionStatus.EXPIRED).length,
      totalWorkers: users.filter(u => u.role === UserRole.WORKER).length,
      monthlyRevenue: activeSubs.reduce((acc, curr) => acc + (curr.amount / curr.durationMonths), 0) * multiplier,
      yearlyRevenue: (activeSubs.reduce((acc, curr) => acc + curr.amount, 0) * 1.5) * multiplier,
      revenueHistory: [
        { month: 'Jan', revenue: 45000 * multiplier },
        { month: 'Feb', revenue: 52000 * multiplier },
        { month: 'Mar', revenue: 48000 * multiplier },
        { month: 'Apr', revenue: 61000 * multiplier },
        { month: 'May', revenue: 58000 * multiplier },
      ],
      growthHistory: [
        { month: 'Jan', customers: Math.round(40 * multiplier) },
        { month: 'Feb', customers: Math.round(45 * multiplier) },
        { month: 'Mar', customers: Math.round(48 * multiplier) },
        { month: 'Apr', customers: Math.round(55 * multiplier) },
        { month: 'May', customers: Math.round(62 * multiplier) },
      ],
    };
  },

  // Attendance
  getAttendance: async () => {
    await delay(200);
    return [...attendance];
  },
  getAttendanceByUserId: async (userId: string) => {
    await delay(200);
    return attendance.filter(a => a.userId === userId);
  },
  logAttendance: async (userId: string, status: 'IN' | 'OUT') => {
    await delay(300);
    const record = {
      id: Math.random().toString(36).substr(2, 9),
      userId,
      timestamp: new Date().toISOString(),
      status
    };
    attendance.push(record);
    return record;
  }
};
