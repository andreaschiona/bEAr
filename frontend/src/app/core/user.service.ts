export type UserRole = 'VIEWER' | 'EDITOR' | 'ADMIN';

export interface UserProfile {
  id: number;
  username: string;
  role: UserRole;
}

export class UserService {
  private currentUser: UserProfile = {
    id: 1,
    username: 'admin',
    role: 'ADMIN'
  };

  getUser(): UserProfile {
    return this.currentUser;
  }

  hasEditAccess(): boolean {
    return this.currentUser.role === 'EDITOR' || this.currentUser.role === 'ADMIN';
  }

  hasDeleteAccess(): boolean {
    return this.currentUser.role === 'ADMIN';
  }

  setRole(role: UserRole) {
    this.currentUser = { ...this.currentUser, role };
  }
}

export const userService = new UserService();
