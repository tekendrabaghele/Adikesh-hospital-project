import 'dotenv/config';
import { authAdmin } from '../lib/firebase/admin';
import prisma from '../utils/db';

async function syncUsers() {
  try {
    const listUsersResult = await authAdmin.listUsers(1000);
    const firebaseUsers = listUsersResult.users;
    
    const dbUsers = await prisma.user.findMany({
      where: {
        firebase_uid: { not: null }
      }
    });
    
    const dbUids = new Set(dbUsers.map(u => u.firebase_uid));
    
    let deletedCount = 0;
    for (const fbUser of firebaseUsers) {
      if (!dbUids.has(fbUser.uid)) {
        console.log(`Deleting orphaned Firebase user: ${fbUser.email} (${fbUser.uid})`);
        await authAdmin.deleteUser(fbUser.uid);
        deletedCount++;
      }
    }
    
    console.log(`Cleanup complete. Deleted ${deletedCount} orphaned users.`);
  } catch (error) {
    console.log('Error syncing users:', error);
  } finally {
    await prisma.$disconnect();
  }
}

syncUsers();
