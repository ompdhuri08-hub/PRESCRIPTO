import axios from 'axios';
const backendUrl = 'https://prescripto-backend-oj2n.onrender.com';
(async () => {
  try {
    const email = 'cli_test_user@example.com';
    const password = 'TestPass123!';
    const name = 'Cli Test';
    console.log('registering...');
    const reg = await axios.post(backendUrl + '/api/user/register', { email, password, name });
    console.log('register response', reg.status, reg.data);
    console.log('logging in...');
    const login = await axios.post(backendUrl + '/api/user/login', { email, password });
    console.log('login response', login.status, login.data);
  } catch (error) {
    console.log('errorStatus', error.response?.status);
    console.log('errorBody', JSON.stringify(error.response?.data));
    console.log('errorMessage', error.message);
  }
})();
