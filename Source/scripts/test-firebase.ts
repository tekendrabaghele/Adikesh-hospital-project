import 'dotenv/config';
import { authAdmin } from '../lib/firebase/admin';

async function listUsers() {
  try {
    const listUsersResult = await authAdmin.listUsers(100);
    listUsersResult.users.forEach((userRecord) => {
      console.log('user', userRecord.toJSON());
    });
  } catch (error) {
    console.log('Error listing users:', error);
  }
}

listUsers();
