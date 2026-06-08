export interface IUser {
  id?: number;
  firstName: string;
  lastName: string;
  emailId: string;
  userId: string;
  password?: string;
  address: string;
  phone?: string;
  userType: number; // 0: admin, 1: customer
  isLoggedIn?: boolean;
}
