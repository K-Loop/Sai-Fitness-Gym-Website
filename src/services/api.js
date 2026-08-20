const MOCK_ACCOUNTS_KEY = 'sai_fitness_accounts';
const TOKEN_KEY = 'sai_fitness_token';
const CURRENT_USER_KEY = 'sai_fitness_user';

const INITIAL_MOCK_USER = {
  name: 'Vijay Kumar',
  email: 'vijay@saifitness.com',
  phone: '9876543210',
  joinedDate: '2021-10-15',
  membership: {
    tier: '3 Month Package',
    daysLeft: 30,
    active: true,
    nextRenewal: '2026-09-20',
    price: '3,000',
    benefits: [
      'Complete Gym Floor Access',
      'Free Workout Program Routine',
      'Diet & Nutrition Assessment',
      'Locker Room & Shower Access',
      'Quarterly Body Composition Tracking'
    ]
  },
  alerts: [
    { id: 1, message: 'Membership expires soon (18 days left).', type: 'warning' }
  ],
  preferences: {
    notifications: true,
    workoutGoals: 'Hypertrophy & Strength',
    privacy: 'private',
    theme: 'dark'
  }
};

// Initialize default data if not present
const initializeDatabase = () => {
  if (!localStorage.getItem(MOCK_ACCOUNTS_KEY)) {
    const defaultAccounts = [
      {
        name: 'Vijay Kumar',
        email: 'vijay@saifitness.com',
        password: 'password123', // Demo credentials
        userData: INITIAL_MOCK_USER
      }
    ];
    localStorage.setItem(MOCK_ACCOUNTS_KEY, JSON.stringify(defaultAccounts));
  }
};

initializeDatabase();

export const apiService = {
  login(email, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const accounts = JSON.parse(localStorage.getItem(MOCK_ACCOUNTS_KEY) || '[]');
        const user = accounts.find(
          (acc) => acc.email.toLowerCase() === email.toLowerCase() && acc.password === password
        );

        if (user) {
          const token = `sai_token_${Math.random().toString(36).substring(2)}`;
          localStorage.setItem(TOKEN_KEY, token);
          localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user.userData));
          resolve({ token, user: user.userData });
        } else {
          reject(new Error('Invalid email or password. Please use: vijay@saifitness.com and password123'));
        }
      }, 500);
    });
  },

  signup(name, email, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const accounts = JSON.parse(localStorage.getItem(MOCK_ACCOUNTS_KEY) || '[]');
        const exists = accounts.some((acc) => acc.email.toLowerCase() === email.toLowerCase());

        if (exists) {
          reject(new Error('An account with this email already exists.'));
          return;
        }

        const newUserData = {
          name,
          email,
          phone: '',
          joinedDate: new Date().toISOString().split('T')[0],
          membership: {
            tier: 'None',
            daysLeft: 0,
            active: false,
            nextRenewal: 'N/A',
            price: '0',
            benefits: []
          },
          alerts: [
            { id: 1, message: 'Please select a membership plan to begin your training.', type: 'info' }
          ],
          preferences: {
            notifications: true,
            workoutGoals: 'General Health & Longevity',
            privacy: 'private',
            theme: 'dark'
          }
        };

        accounts.push({
          name,
          email,
          password,
          userData: newUserData
        });

        localStorage.setItem(MOCK_ACCOUNTS_KEY, JSON.stringify(accounts));
        resolve({ success: true });
      }, 500);
    });
  },

  logout() {
    return new Promise((resolve) => {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(CURRENT_USER_KEY);
      resolve({ success: true });
    });
  },

  getCurrentUser() {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return null;
    const userJson = localStorage.getItem(CURRENT_USER_KEY);
    return userJson ? JSON.parse(userJson) : null;
  },

  fetchUserData() {
    return new Promise((resolve, reject) => {
      const token = localStorage.getItem(TOKEN_KEY);
      if (!token) {
        reject(new Error('Unauthorized'));
        return;
      }
      const user = JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || 'null');
      if (user) {
        resolve(user);
      } else {
        reject(new Error('User not found'));
      }
    });
  },

  updateUserData(updatedUser) {
    return new Promise((resolve, reject) => {
      const token = localStorage.getItem(TOKEN_KEY);
      if (!token) {
        reject(new Error('Unauthorized'));
        return;
      }

      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));

      const accounts = JSON.parse(localStorage.getItem(MOCK_ACCOUNTS_KEY) || '[]');
      const updatedAccounts = accounts.map((acc) => {
        if (acc.email.toLowerCase() === updatedUser.email.toLowerCase()) {
          return { ...acc, name: updatedUser.name, userData: updatedUser };
        }
        return acc;
      });
      localStorage.setItem(MOCK_ACCOUNTS_KEY, JSON.stringify(updatedAccounts));

      resolve(updatedUser);
    });
  },

  selectMembershipPlan(planTier, price, benefits) {
    return new Promise((resolve, reject) => {
      const user = this.getCurrentUser();
      if (!user) {
        reject(new Error('Unauthorized'));
        return;
      }

      const updatedUser = {
        ...user,
        membership: {
          tier: planTier,
          daysLeft: 30, // Default 30 days
          active: true,
          nextRenewal: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          price,
          benefits
        },
        alerts: user.alerts.filter(a => !a.message.includes('select a membership'))
      };

      this.updateUserData(updatedUser).then(resolve).catch(reject);
    });
  }
};
