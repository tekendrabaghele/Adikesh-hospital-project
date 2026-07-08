export interface Session {
  id: string;
  userId: string;
  refreshToken: string;
  expiresAt: Date;
  createdAt: Date;
  isRevoked: boolean;
}

export interface ISessionRepository {
  create(userId: string, refreshToken: string, expiresAt: Date): Promise<Session>;
  findByToken(refreshToken: string): Promise<Session | null>;
  revoke(id: string): Promise<void>;
  revokeAllForUser(userId: string): Promise<void>;
}

export class MockSessionRepository implements ISessionRepository {
  private sessions: Session[] = [];

  async create(userId: string, refreshToken: string, expiresAt: Date): Promise<Session> {
    const newSession: Session = {
      id: crypto.randomUUID(),
      userId,
      refreshToken,
      expiresAt,
      createdAt: new Date(),
      isRevoked: false,
    };
    this.sessions.push(newSession);
    return newSession;
  }

  async findByToken(refreshToken: string): Promise<Session | null> {
    return this.sessions.find((s) => s.refreshToken === refreshToken && !s.isRevoked) || null;
  }

  async revoke(id: string): Promise<void> {
    const session = this.sessions.find((s) => s.id === id);
    if (session) session.isRevoked = true;
  }

  async revokeAllForUser(userId: string): Promise<void> {
    this.sessions.forEach((s) => {
      if (s.userId === userId) s.isRevoked = true;
    });
  }
}
