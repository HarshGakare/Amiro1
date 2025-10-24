const fakeDB = {
  users: [],
};

export const AuthService = {
  signup: async (email, password, username, phone) => {
    if (fakeDB.users.find(u => u.email === email)) {
      throw new Error('User already exists');
    }
    fakeDB.users.push({ email, password, username, phone });
    return 'signed-up';
  },

  login: async (email, password) => {
    const user = fakeDB.users.find(u => u.email === email && u.password === password);
    if (!user) {
      throw new Error('Invalid credentials');
    }
    return 'fake-token';
  },
};
