export const delay = (ms) => new Promise(res => setTimeout(res, ms));

// Mock User DB
const users = [{ id: 'user_1', email: 'test@ecotrack.com', password: 'password123' }];

export const loginMock = async (email, password) => {
  await delay(800);
  const user = users.find(u => u.email === email && u.password === password);
  if (user) return { user };
  throw new Error('Invalid login credentials');
};

export const fetchGroceriesMock = async () => {
  await delay(600);
  // Return some seed data
  return [
    { id: 1, name: 'Beef', category: 'Meat', amount: '1kg', co2: 27.0, date: new Date().toISOString() },
    { id: 2, name: 'Milk', category: 'Dairy', amount: '1L', co2: 3.2, date: new Date().toISOString() },
    { id: 3, name: 'Tomatoes', category: 'Produce', amount: '1kg', co2: 1.4, date: new Date().toISOString() },
    { id: 4, name: 'Cheese', category: 'Dairy', amount: '500g', co2: 11.0, date: new Date(Date.now() - 86400000).toISOString() }
  ];
};
