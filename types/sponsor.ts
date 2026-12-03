export interface Sponsor {
  _id?: string;
  name: string;
  amount: number;
  message?: string;
  isVisible: boolean;
  createdAt: Date;
}