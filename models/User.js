const bcrypt = require('bcryptjs');

class User {
  constructor() {
    this.users = []; // In production, this would be a database connection
  }

  async create(userData) {
    const { email, password, name, role = 'collaborator' } = userData;
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = {
      id: Date.now().toString(),
      email,
      password: hashedPassword,
      name,
      role: role === 'admin' ? 'admin' : 'collaborator',
      createdAt: new Date()
    };

    this.users.push(user);
    return user;
  }

  findByEmail(email) {
    return this.users.find(user => user.email === email);
  }

  findById(id) {
    return this.users.find(user => user.id === id);
  }

  async validatePassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  getPublicData(user) {
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      createdAt: user.createdAt
    };
  }

  findAll() {
    return this.users.map(user => this.getPublicData(user));
  }
}

module.exports = new User();