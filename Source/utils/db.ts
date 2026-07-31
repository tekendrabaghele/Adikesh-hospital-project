import { PrismaClient } from '@prisma/client';
import { PrismaLibSql } from '@prisma/adapter-libsql';

import { CircuitBreaker } from '@/lib/circuit-breaker';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('DATABASE_URL must be set.');
}

const adapter = new PrismaLibSql({
  url: databaseUrl,
  authToken: process.env.DATABASE_AUTH_TOKEN,
});

const dbBreaker = new CircuitBreaker('Turso-DB', {
  failureThreshold: 5,
  requestTimeoutMs: 8000, 
  maxConcurrent: 50,
});

const prismaClientSingleton = () => {
  const baseClient = new PrismaClient({ adapter });
  
  // Wrap all queries in the circuit breaker
  return baseClient.$extends({
    query: {
      $allModels: {
        async $allOperations({ operation, model, args, query }) {
          return dbBreaker.execute(() => query(args));
        },
      },
    },
  });
};

const globalForPrisma = globalThis as unknown as {
  prismaGlobal: ReturnType<typeof prismaClientSingleton> | undefined;
};

const prisma = globalForPrisma.prismaGlobal ?? prismaClientSingleton();

export default prisma;

if (process.env.NODE_ENV !== 'production')
  globalForPrisma.prismaGlobal = prisma;
