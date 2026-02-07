export const testData = {
  validCredentials: {
    username: 'testuser@example.com',
    password: 'ValidPass123!'
  },
  invalidCredentials: {
    invalidUsername: {
      username: 'invaliduser@example.com',
      password: 'ValidPass123!'
    },
    invalidPassword: {
      username: 'testuser@example.com',
      password: 'WrongPassword123!'
    },
    emptyUsername: {
      username: '',
      password: 'ValidPass123!'
    },
    emptyPassword: {
      username: 'testuser@example.com',
      password: ''
    },
    bothEmpty: {
      username: '',
      password: ''
    }
  },
  passwordMaskingTest: {
    password: 'TestPassword123!'
  }
};

export const urls = {
  loginPage: '/login',
  dashboardPage: '/dashboard'
};

export const timeouts = {
  default: 5000,
  extended: 10000
};