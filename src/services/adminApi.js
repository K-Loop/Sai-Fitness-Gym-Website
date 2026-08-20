const ADMIN_ACCOUNTS_KEY = 'sai_fitness_admin_accounts';
const ADMIN_TOKEN_KEY = 'sai_fitness_admin_token';
const CURRENT_ADMIN_KEY = 'sai_fitness_admin_user';

const MEMBERS_DB_KEY = 'sai_fitness_members_db';
const TRANSACTIONS_DB_KEY = 'sai_fitness_transactions_db';
const TRAINERS_DB_KEY = 'sai_fitness_trainers_db';
const SUBSCRIPTIONS_DB_KEY = 'sai_fitness_subscriptions_db';
const RENEWALS_DB_KEY = 'sai_fitness_renewals_db';
const RECEIPTS_DB_KEY = 'sai_fitness_receipts_db';
const ATTENDANCE_DB_KEY = 'sai_fitness_attendance_db';

// ── Real SAI FITNESS STUDIO pricing from brochure ──
const MEMBERSHIP_PLANS = [
  { id: 'plan-1m', name: '1 Month Package', duration: 1, durationUnit: 'month', price: 1500, color: '#3B82F6', status: 'Active', benefits: ['Gym Access', 'Locker', 'Basic Equipment'], created: '2024-01-01' },
  { id: 'plan-3m', name: '3 Month Package', duration: 3, durationUnit: 'months', price: 3000, color: '#22C55E', status: 'Active', benefits: ['Gym Access', 'Locker', 'All Equipment', 'Diet Tips'], created: '2024-01-01' },
  { id: 'plan-6m', name: '6 Month Package', duration: 6, durationUnit: 'months', price: 4500, color: '#F97316', status: 'Active', benefits: ['Gym Access', 'Locker', 'All Equipment', 'Diet Plan', 'Body Assessment'], created: '2024-01-01' },
  { id: 'plan-1y', name: '1 Year Package', duration: 12, durationUnit: 'year', price: 6000, color: '#EC4899', status: 'Active', benefits: ['Gym Access', 'Locker', 'All Equipment', 'Diet Plan', 'Body Assessment', 'Priority Support'], created: '2024-01-01' },
  { id: 'pt-1m', name: 'Personal Training 1 Month', duration: 1, durationUnit: 'month', price: 5000, color: '#FACC15', status: 'Active', benefits: ['Personal Trainer', 'Custom Workout', 'Diet Counseling', 'Weight Training', 'CrossFit'], created: '2024-01-01' },
  { id: 'pt-3m', name: 'Personal Training 3 Months', duration: 3, durationUnit: 'months', price: 15000, color: '#7C3AED', status: 'Active', benefits: ['Personal Trainer', 'Custom Workout', 'Diet Counseling', 'Weight Training', 'CrossFit', 'Kettlebell Training'], created: '2024-01-01' }
];

const INITIAL_MEMBERS = [
  { id: 'M-10429', name: 'Rajesh Kumar', plan: '3 Month Package', planId: 'plan-3m', price: '3,000', trainer: 'Josh Hazle', attendance: '18/mo', paymentStatus: 'PAID', expiryDays: 14, status: 'Active', email: 'rajesh@gmail.com', phone: '9876543001', joined: '2026-05-10', startDate: '2026-06-01', expiryDate: '2026-09-01', gender: 'Male' },
  { id: 'M-10511', name: 'Priya Sharma', plan: '1 Month Package', planId: 'plan-1m', price: '1,500', trainer: 'Elena Josh', attendance: '4/mo', paymentStatus: 'PENDING', expiryDays: -2, status: 'Inactive', email: 'priya@gmail.com', phone: '9876543002', joined: '2026-07-11', startDate: '2026-07-11', expiryDate: '2026-08-11', gender: 'Female' },
  { id: 'M-10688', name: 'Arun Prakash', plan: '6 Month Package', planId: 'plan-6m', price: '4,500', trainer: 'David Laim', attendance: '12/mo', paymentStatus: 'PAID', expiryDays: 45, status: 'Active', email: 'arun@gmail.com', phone: '9876543003', joined: '2026-03-18', startDate: '2026-04-01', expiryDate: '2026-10-01', gender: 'Male' },
  { id: 'M-10722', name: 'Sneha Reddy', plan: '1 Year Package', planId: 'plan-1y', price: '6,000', trainer: 'Josh Hazle', attendance: '20/mo', paymentStatus: 'PAID', expiryDays: 5, status: 'Active', email: 'sneha@gmail.com', phone: '9876543004', joined: '2025-09-01', startDate: '2025-09-01', expiryDate: '2026-09-01', gender: 'Female' },
  { id: 'M-10812', name: 'Vijay Kumar', plan: 'Personal Training 1 Month', planId: 'pt-1m', price: '5,000', trainer: 'David Laim', attendance: '22/mo', paymentStatus: 'PAID', expiryDays: 18, status: 'Active', email: 'vijay@saifitness.com', phone: '9876543210', joined: '2026-06-15', startDate: '2026-08-01', expiryDate: '2026-09-01', gender: 'Male' },
  { id: 'M-10901', name: 'Kavitha Nair', plan: '3 Month Package', planId: 'plan-3m', price: '3,000', trainer: 'Sydney Swee', attendance: '15/mo', paymentStatus: 'PAID', expiryDays: 32, status: 'Active', email: 'kavitha@gmail.com', phone: '9876543005', joined: '2026-06-01', startDate: '2026-06-15', expiryDate: '2026-09-15', gender: 'Female' },
  { id: 'M-10955', name: 'Dinesh Babu', plan: '1 Month Package', planId: 'plan-1m', price: '1,500', trainer: 'Unassigned', attendance: '8/mo', paymentStatus: 'PAID', expiryDays: 3, status: 'Active', email: 'dinesh@gmail.com', phone: '9876543006', joined: '2026-07-20', startDate: '2026-07-20', expiryDate: '2026-08-20', gender: 'Male' },
  { id: 'M-11002', name: 'Lakshmi Devi', plan: 'Personal Training 3 Months', planId: 'pt-3m', price: '15,000', trainer: 'Elena Josh', attendance: '24/mo', paymentStatus: 'PAID', expiryDays: 60, status: 'Active', email: 'lakshmi@gmail.com', phone: '9876543007', joined: '2026-05-01', startDate: '2026-06-01', expiryDate: '2026-09-01', gender: 'Female' }
];

const INITIAL_TRANSACTIONS = [
  { txId: 'TRX-89012', member: 'Vijay Kumar', memberId: 'M-10812', plan: 'Personal Training 1 Month', amount: '5,000', method: 'UPI', status: 'PAID', date: '2026-08-15' },
  { txId: 'TRX-89011', member: 'Sneha Reddy', memberId: 'M-10722', plan: '1 Year Package', amount: '6,000', method: 'Cash', status: 'PAID', date: '2026-08-14' },
  { txId: 'TRX-89010', member: 'Arun Prakash', memberId: 'M-10688', plan: '6 Month Package', amount: '4,500', method: 'Card', status: 'PAID', date: '2026-08-12' },
  { txId: 'TRX-89009', member: 'Priya Sharma', memberId: 'M-10511', plan: '1 Month Package', amount: '1,500', method: 'UPI', status: 'FAILED', date: '2026-08-10' },
  { txId: 'TRX-89008', member: 'Rajesh Kumar', memberId: 'M-10429', plan: '3 Month Package', amount: '3,000', method: 'Cash', status: 'PAID', date: '2026-08-08' },
  { txId: 'TRX-89007', member: 'Kavitha Nair', memberId: 'M-10901', plan: '3 Month Package', amount: '3,000', method: 'UPI', status: 'PAID', date: '2026-08-05' },
  { txId: 'TRX-89006', member: 'Lakshmi Devi', memberId: 'M-11002', plan: 'Personal Training 3 Months', amount: '15,000', method: 'Bank Transfer', status: 'PAID', date: '2026-07-28' },
  { txId: 'TRX-89005', member: 'Dinesh Babu', memberId: 'M-10955', plan: '1 Month Package', amount: '1,500', method: 'Cash', status: 'PAID', date: '2026-07-20' }
];

const INITIAL_TRAINERS = [
  { id: 'TR-01', name: 'Josh Hazle', specialty: 'Strength & Conditioning', capacity: '85%', sessions: 24, status: 'Active', phone: '9988776601', trainees: ['M-10429', 'M-10722'], attendance: '96%' },
  { id: 'TR-02', name: 'Elena Josh', specialty: 'Yoga & Mobility', capacity: '60%', sessions: 18, status: 'Active', phone: '9988776602', trainees: ['M-10511', 'M-11002'], attendance: '92%' },
  { id: 'TR-03', name: 'David Laim', specialty: 'CrossFit & HIIT', capacity: '95%', sessions: 32, status: 'Active', phone: '9988776603', trainees: ['M-10688', 'M-10812'], attendance: '98%' },
  { id: 'TR-04', name: 'Sydney Swee', specialty: 'Pilates & Kettlebell', capacity: '45%', sessions: 12, status: 'Active', phone: '9988776604', trainees: ['M-10901'], attendance: '88%' }
];

const INITIAL_SUBSCRIPTIONS = [
  { id: 'SUB-001', memberId: 'M-10429', member: 'Rajesh Kumar', plan: '3 Month Package', planId: 'plan-3m', startDate: '2026-06-01', expiryDate: '2026-09-01', amount: '3,000', paymentStatus: 'PAID', status: 'Active' },
  { id: 'SUB-002', memberId: 'M-10511', member: 'Priya Sharma', plan: '1 Month Package', planId: 'plan-1m', startDate: '2026-07-11', expiryDate: '2026-08-11', amount: '1,500', paymentStatus: 'PENDING', status: 'Expired' },
  { id: 'SUB-003', memberId: 'M-10688', member: 'Arun Prakash', plan: '6 Month Package', planId: 'plan-6m', startDate: '2026-04-01', expiryDate: '2026-10-01', amount: '4,500', paymentStatus: 'PAID', status: 'Active' },
  { id: 'SUB-004', memberId: 'M-10722', member: 'Sneha Reddy', plan: '1 Year Package', planId: 'plan-1y', startDate: '2025-09-01', expiryDate: '2026-09-01', amount: '6,000', paymentStatus: 'PAID', status: 'Expiring' },
  { id: 'SUB-005', memberId: 'M-10812', member: 'Vijay Kumar', plan: 'Personal Training 1 Month', planId: 'pt-1m', startDate: '2026-08-01', expiryDate: '2026-09-01', amount: '5,000', paymentStatus: 'PAID', status: 'Active' },
  { id: 'SUB-006', memberId: 'M-10901', member: 'Kavitha Nair', plan: '3 Month Package', planId: 'plan-3m', startDate: '2026-06-15', expiryDate: '2026-09-15', amount: '3,000', paymentStatus: 'PAID', status: 'Active' },
  { id: 'SUB-007', memberId: 'M-10955', member: 'Dinesh Babu', plan: '1 Month Package', planId: 'plan-1m', startDate: '2026-07-20', expiryDate: '2026-08-20', amount: '1,500', paymentStatus: 'PAID', status: 'Expiring' },
  { id: 'SUB-008', memberId: 'M-11002', member: 'Lakshmi Devi', plan: 'Personal Training 3 Months', planId: 'pt-3m', startDate: '2026-06-01', expiryDate: '2026-09-01', amount: '15,000', paymentStatus: 'PAID', status: 'Active' }
];

const INITIAL_RENEWALS = [
  { id: 'REN-001', memberId: 'M-10429', member: 'Rajesh Kumar', oldPlan: '1 Month Package', newPlan: '3 Month Package', previousExpiry: '2026-05-10', newExpiry: '2026-09-01', amount: '3,000', renewalDate: '2026-06-01' },
  { id: 'REN-002', memberId: 'M-10812', member: 'Vijay Kumar', oldPlan: '3 Month Package', newPlan: 'Personal Training 1 Month', previousExpiry: '2026-07-15', newExpiry: '2026-09-01', amount: '5,000', renewalDate: '2026-08-01' },
  { id: 'REN-003', memberId: 'M-10688', member: 'Arun Prakash', oldPlan: '3 Month Package', newPlan: '6 Month Package', previousExpiry: '2026-03-18', newExpiry: '2026-10-01', amount: '4,500', renewalDate: '2026-04-01' }
];

const INITIAL_RECEIPTS = [
  { id: 'RCT-2026-001', txId: 'TRX-89012', memberId: 'M-10812', member: 'Vijay Kumar', plan: 'Personal Training 1 Month', duration: '1 Month', amount: '5,000', method: 'UPI', date: '2026-08-15', startDate: '2026-08-01', expiryDate: '2026-09-01', trainer: 'David Laim' },
  { id: 'RCT-2026-002', txId: 'TRX-89011', memberId: 'M-10722', member: 'Sneha Reddy', plan: '1 Year Package', duration: '12 Months', amount: '6,000', method: 'Cash', date: '2026-08-14', startDate: '2025-09-01', expiryDate: '2026-09-01', trainer: 'Josh Hazle' },
  { id: 'RCT-2026-003', txId: 'TRX-89010', memberId: 'M-10688', member: 'Arun Prakash', plan: '6 Month Package', duration: '6 Months', amount: '4,500', method: 'Card', date: '2026-08-12', startDate: '2026-04-01', expiryDate: '2026-10-01', trainer: 'David Laim' },
  { id: 'RCT-2026-004', txId: 'TRX-89008', memberId: 'M-10429', member: 'Rajesh Kumar', plan: '3 Month Package', duration: '3 Months', amount: '3,000', method: 'Cash', date: '2026-08-08', startDate: '2026-06-01', expiryDate: '2026-09-01', trainer: 'Josh Hazle' }
];

const INITIAL_ATTENDANCE = [
  { id: 'ATT-001', memberId: 'M-10812', member: 'Vijay Kumar', membership: 'Personal Training 1 Month', checkIn: '06:15 AM', checkOut: '07:45 AM', date: '2026-08-20', status: 'Present' },
  { id: 'ATT-002', memberId: 'M-10429', member: 'Rajesh Kumar', membership: '3 Month Package', checkIn: '07:00 AM', checkOut: '08:30 AM', date: '2026-08-20', status: 'Present' },
  { id: 'ATT-003', memberId: 'M-10688', member: 'Arun Prakash', membership: '6 Month Package', checkIn: '09:30 AM', checkOut: '11:00 AM', date: '2026-08-20', status: 'Late' },
  { id: 'ATT-004', memberId: 'M-10511', member: 'Priya Sharma', membership: '1 Month Package', checkIn: '-', checkOut: '-', date: '2026-08-20', status: 'Absent' },
  { id: 'ATT-005', memberId: 'M-10722', member: 'Sneha Reddy', membership: '1 Year Package', checkIn: '05:45 AM', checkOut: '07:15 AM', date: '2026-08-20', status: 'Present' },
  { id: 'ATT-006', memberId: 'M-10901', member: 'Kavitha Nair', membership: '3 Month Package', checkIn: '06:30 AM', checkOut: '08:00 AM', date: '2026-08-20', status: 'Present' },
  { id: 'ATT-007', memberId: 'M-10955', member: 'Dinesh Babu', membership: '1 Month Package', checkIn: '10:15 AM', checkOut: '-', date: '2026-08-20', status: 'Late' },
  { id: 'ATT-008', memberId: 'M-11002', member: 'Lakshmi Devi', membership: 'Personal Training 3 Months', checkIn: '04:30 PM', checkOut: '06:00 PM', date: '2026-08-20', status: 'Present' }
];

const initializeAdminDatabase = () => {
  let adminAccounts = [];
  try {
    const existing = localStorage.getItem(ADMIN_ACCOUNTS_KEY);
    if (existing) {
      adminAccounts = JSON.parse(existing);
    }
  } catch (e) {
    adminAccounts = [];
  }

  if (!Array.isArray(adminAccounts)) {
    adminAccounts = [];
  }

  const demoEmail = 'admin@saifitness.com';
  const demoAccountIndex = adminAccounts.findIndex(
    (a) => a && a.email && a.email.toLowerCase() === demoEmail.toLowerCase()
  );

  const demoUser = {
    name: 'Raghul',
    email: demoEmail,
    password: 'admin123',
    role: 'Administrator'
  };

  if (demoAccountIndex === -1) {
    adminAccounts.push(demoUser);
  } else {
    adminAccounts[demoAccountIndex] = {
      ...adminAccounts[demoAccountIndex],
      name: 'Raghul',
      password: 'admin123',
      role: 'Administrator'
    };
  }

  localStorage.setItem(ADMIN_ACCOUNTS_KEY, JSON.stringify(adminAccounts));

  // Always refresh seed data to reflect latest schema
  localStorage.setItem(MEMBERS_DB_KEY, JSON.stringify(INITIAL_MEMBERS));
  localStorage.setItem(TRANSACTIONS_DB_KEY, JSON.stringify(INITIAL_TRANSACTIONS));
  localStorage.setItem(TRAINERS_DB_KEY, JSON.stringify(INITIAL_TRAINERS));
  localStorage.setItem(SUBSCRIPTIONS_DB_KEY, JSON.stringify(INITIAL_SUBSCRIPTIONS));
  localStorage.setItem(RENEWALS_DB_KEY, JSON.stringify(INITIAL_RENEWALS));
  localStorage.setItem(RECEIPTS_DB_KEY, JSON.stringify(INITIAL_RECEIPTS));
  localStorage.setItem(ATTENDANCE_DB_KEY, JSON.stringify(INITIAL_ATTENDANCE));
};

initializeAdminDatabase();

export const adminApiService = {
  // ── Auth ──
  adminLogin(email, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!email || !password) {
          reject(new Error('Invalid administrative credentials.'));
          return;
        }
        const trimmedEmail = email.trim();
        const admins = JSON.parse(localStorage.getItem(ADMIN_ACCOUNTS_KEY) || '[]');
        const admin = admins.find(
          (a) => a && a.email && a.email.toLowerCase() === trimmedEmail.toLowerCase() && a.password === password
        );
        if (admin) {
          const token = `sai_admin_token_${Math.random().toString(36).substring(2)}`;
          localStorage.setItem(ADMIN_TOKEN_KEY, token);
          localStorage.setItem(CURRENT_ADMIN_KEY, JSON.stringify(admin));
          resolve({ token, admin });
        } else {
          reject(new Error('Invalid administrative credentials.'));
        }
      }, 500);
    });
  },

  adminLogout() {
    return new Promise((resolve) => {
      localStorage.removeItem(ADMIN_TOKEN_KEY);
      localStorage.removeItem(CURRENT_ADMIN_KEY);
      resolve({ success: true });
    });
  },

  getCurrentAdmin() {
    const token = localStorage.getItem(ADMIN_TOKEN_KEY);
    const adminJson = localStorage.getItem(CURRENT_ADMIN_KEY);
    if (!token || !adminJson) {
      localStorage.removeItem(ADMIN_TOKEN_KEY);
      localStorage.removeItem(CURRENT_ADMIN_KEY);
      return null;
    }
    try {
      return JSON.parse(adminJson);
    } catch (e) {
      localStorage.removeItem(ADMIN_TOKEN_KEY);
      localStorage.removeItem(CURRENT_ADMIN_KEY);
      return null;
    }
  },

  // ── Dashboard ──
  fetchAdminDashboard() {
    return new Promise((resolve) => {
      const members = JSON.parse(localStorage.getItem(MEMBERS_DB_KEY) || '[]');
      const txs = JSON.parse(localStorage.getItem(TRANSACTIONS_DB_KEY) || '[]');
      const attendance = JSON.parse(localStorage.getItem(ATTENDANCE_DB_KEY) || '[]');
      const subs = JSON.parse(localStorage.getItem(SUBSCRIPTIONS_DB_KEY) || '[]');
      
      const totalMembers = members.length;
      const activeMembers = members.filter(m => m.status === 'Active').length;
      const inactiveMembers = members.filter(m => m.status === 'Inactive').length;
      
      const todayAttendance = attendance;
      const present = todayAttendance.filter(a => a.status === 'Present').length;
      const absent = todayAttendance.filter(a => a.status === 'Absent').length;
      const late = todayAttendance.filter(a => a.status === 'Late').length;
      const attendancePercent = todayAttendance.length > 0 ? Math.round((present / todayAttendance.length) * 100) : 0;

      const activeSubs = subs.filter(s => s.status === 'Active').length;
      const expiringSubs = subs.filter(s => s.status === 'Expiring').length;
      const expiredSubs = subs.filter(s => s.status === 'Expired').length;

      const todayRevenue = txs.filter(t => t.status === 'PAID' && t.date === '2026-08-20').reduce((acc, t) => acc + parseInt(t.amount.replace(/,/g, '')), 0);
      const monthlyRevenue = txs.filter(t => t.status === 'PAID').reduce((acc, t) => acc + parseInt(t.amount.replace(/,/g, '')), 0);
      const pendingFees = members.filter(m => m.paymentStatus === 'PENDING').length;

      resolve({
        totalMembers,
        activeMembers,
        inactiveMembers,
        present,
        absent,
        late,
        attendancePercent,
        activeSubs,
        expiringSubs,
        expiredSubs,
        todayRevenue,
        monthlyRevenue,
        pendingFees,
        recentActivity: [
          { type: 'checkin', text: 'Vijay Kumar checked in', time: '2 mins ago', desc: 'Card Reader 1' },
          { type: 'payment', text: '₹5,000 received from Vijay Kumar', time: '15 mins ago', desc: 'PT 1 Month Renewal' },
          { type: 'renewal', text: 'Sneha Reddy renewed 1 Year Package', time: '1 hr ago', desc: '₹6,000 via Cash' },
          { type: 'checkin', text: 'Rajesh Kumar checked in', time: '2 hrs ago', desc: 'Front Desk' },
          { type: 'alert', text: 'Dinesh Babu membership expiring in 3 days', time: '3 hrs ago', desc: '1 Month Package' }
        ]
      });
    });
  },

  // ── Members ──
  fetchMembers() {
    return new Promise((resolve) => {
      resolve(JSON.parse(localStorage.getItem(MEMBERS_DB_KEY) || '[]'));
    });
  },

  addMember(member) {
    return new Promise((resolve) => {
      const members = JSON.parse(localStorage.getItem(MEMBERS_DB_KEY) || '[]');
      const newMember = {
        ...member,
        id: `M-${Math.floor(10000 + Math.random() * 90000)}`,
        attendance: '0/mo',
        paymentStatus: 'PAID'
      };
      members.unshift(newMember);
      localStorage.setItem(MEMBERS_DB_KEY, JSON.stringify(members));
      resolve(newMember);
    });
  },

  deactivateMember(id) {
    return new Promise((resolve) => {
      const members = JSON.parse(localStorage.getItem(MEMBERS_DB_KEY) || '[]');
      const updated = members.map(m => {
        if (m.id === id) {
          return { ...m, status: 'Inactive', paymentStatus: 'PENDING', expiryDays: -1 };
        }
        return m;
      });
      localStorage.setItem(MEMBERS_DB_KEY, JSON.stringify(updated));
      resolve({ success: true });
    });
  },

  // ── Transactions / Payments ──
  fetchTransactions() {
    return new Promise((resolve) => {
      resolve(JSON.parse(localStorage.getItem(TRANSACTIONS_DB_KEY) || '[]'));
    });
  },

  collectPayment(memberId, plan, amount, method) {
    return new Promise((resolve) => {
      const txs = JSON.parse(localStorage.getItem(TRANSACTIONS_DB_KEY) || '[]');
      const members = JSON.parse(localStorage.getItem(MEMBERS_DB_KEY) || '[]');
      const member = members.find(m => m.id === memberId) || { name: 'Unknown Member' };

      const newTx = {
        txId: `TRX-${Math.floor(10000 + Math.random() * 90000)}`,
        member: member.name,
        memberId,
        plan,
        amount,
        method,
        status: 'PAID',
        date: new Date().toISOString().split('T')[0]
      };

      txs.unshift(newTx);
      localStorage.setItem(TRANSACTIONS_DB_KEY, JSON.stringify(txs));

      const updatedMembers = members.map(m => {
        if (m.id === memberId) {
          return { ...m, paymentStatus: 'PAID', status: 'Active', expiryDays: 30 };
        }
        return m;
      });
      localStorage.setItem(MEMBERS_DB_KEY, JSON.stringify(updatedMembers));
      resolve(newTx);
    });
  },

  // ── Trainers ──
  fetchTrainers() {
    return new Promise((resolve) => {
      resolve(JSON.parse(localStorage.getItem(TRAINERS_DB_KEY) || '[]'));
    });
  },

  // ── Subscriptions ──
  fetchSubscriptions() {
    return new Promise((resolve) => {
      resolve(JSON.parse(localStorage.getItem(SUBSCRIPTIONS_DB_KEY) || '[]'));
    });
  },

  // ── Renewals ──
  fetchRenewals() {
    return new Promise((resolve) => {
      resolve(JSON.parse(localStorage.getItem(RENEWALS_DB_KEY) || '[]'));
    });
  },

  renewSubscription(memberId, newPlanId) {
    return new Promise((resolve) => {
      const subs = JSON.parse(localStorage.getItem(SUBSCRIPTIONS_DB_KEY) || '[]');
      const members = JSON.parse(localStorage.getItem(MEMBERS_DB_KEY) || '[]');
      const renewals = JSON.parse(localStorage.getItem(RENEWALS_DB_KEY) || '[]');
      
      const member = members.find(m => m.id === memberId);
      const plan = MEMBERSHIP_PLANS.find(p => p.id === newPlanId);
      if (!member || !plan) { resolve({ success: false }); return; }

      const oldSub = subs.find(s => s.memberId === memberId);
      const today = new Date().toISOString().split('T')[0];

      const renewal = {
        id: `REN-${Math.floor(100 + Math.random() * 900)}`,
        memberId, member: member.name,
        oldPlan: member.plan, newPlan: plan.name,
        previousExpiry: member.expiryDate || today,
        newExpiry: today, amount: plan.price.toLocaleString(),
        renewalDate: today
      };
      renewals.unshift(renewal);
      localStorage.setItem(RENEWALS_DB_KEY, JSON.stringify(renewals));
      resolve({ success: true, renewal });
    });
  },

  // ── Receipts ──
  fetchReceipts() {
    return new Promise((resolve) => {
      resolve(JSON.parse(localStorage.getItem(RECEIPTS_DB_KEY) || '[]'));
    });
  },

  // ── Attendance ──
  fetchAttendanceRecords() {
    return new Promise((resolve) => {
      resolve(JSON.parse(localStorage.getItem(ATTENDANCE_DB_KEY) || '[]'));
    });
  },

  // ── Membership Plans ──
  fetchMembershipPlans() {
    return new Promise((resolve) => {
      resolve(MEMBERSHIP_PLANS);
    });
  },

  // ── Analytics ──
  fetchAnalytics() {
    return new Promise((resolve) => {
      const txs = JSON.parse(localStorage.getItem(TRANSACTIONS_DB_KEY) || '[]');
      const members = JSON.parse(localStorage.getItem(MEMBERS_DB_KEY) || '[]');
      
      const paidTxs = txs.filter(t => t.status === 'PAID');
      const totalRevenue = paidTxs.reduce((acc, t) => acc + parseInt(t.amount.replace(/,/g, '')), 0);

      resolve({
        totalRevenue,
        dailyRevenue: 5000,
        weeklyRevenue: 24500,
        monthlyRevenue: totalRevenue,
        yearlyRevenue: totalRevenue * 6,
        revenueByPlan: [
          { plan: '1 Month', revenue: 3000, color: '#3B82F6' },
          { plan: '3 Months', revenue: 6000, color: '#22C55E' },
          { plan: '6 Months', revenue: 4500, color: '#F97316' },
          { plan: '1 Year', revenue: 6000, color: '#EC4899' },
          { plan: 'PT 1 Month', revenue: 5000, color: '#FACC15' },
          { plan: 'PT 3 Months', revenue: 15000, color: '#7C3AED' }
        ],
        revenueByMethod: [
          { method: 'Cash', amount: 10500 },
          { method: 'UPI', amount: 9500 },
          { method: 'Card', amount: 4500 },
          { method: 'Bank Transfer', amount: 15000 }
        ],
        monthlyTrend: [
          { month: 'Mar', revenue: 28000 },
          { month: 'Apr', revenue: 35000 },
          { month: 'May', revenue: 42000 },
          { month: 'Jun', revenue: 38000 },
          { month: 'Jul', revenue: 45000 },
          { month: 'Aug', revenue: totalRevenue }
        ],
        totalMembers: members.length,
        activeMembers: members.filter(m => m.status === 'Active').length,
        inactiveMembers: members.filter(m => m.status === 'Inactive').length,
        newMembersThisMonth: 3,
        retentionRate: 87
      });
    });
  }
};
