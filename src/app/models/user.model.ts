export interface User {
  id?: string;
  userId: string;
  name?: string;
  role: 'admin' | 'user';
  token?: string;
}
