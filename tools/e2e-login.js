(async function(){
  try{
    const loginRes = await fetch('http://localhost:4000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: 'admin', password: 'admin123', role: 'admin' })
    });
    const loginJson = await loginRes.json();
    console.log('LOGIN RESPONSE:');
    console.log(JSON.stringify(loginJson, null, 2));

    if (!loginJson.token) {
      console.error('No token returned');
      process.exit(1);
    }

    const usersRes = await fetch('http://localhost:4000/api/users', {
      headers: { Authorization: `Bearer ${loginJson.token}` }
    });
    const usersJson = await usersRes.json();
    console.log('\nUSERS RESPONSE:');
    console.log(JSON.stringify(usersJson, null, 2));
  } catch (err) {
    console.error('ERROR', err);
    process.exit(2);
  }
})();
