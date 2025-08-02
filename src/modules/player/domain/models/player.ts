export interface Player {
  id: string;
  name: string;
  nickname?: string;
  avatarColor: string;
  email?: string;
  phoneNumber?: string;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
  isDeleted: boolean;
}
