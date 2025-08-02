import { Model } from "@nozbe/watermelondb";
import { date, field, readonly } from "@nozbe/watermelondb/decorators";

export class PlayerModel extends Model {
  static table = 'players';
  
  @field('name') name!: string;
  @field('nickname') nickname?: string;
  @field('avatar_color') avatarColor!: string;
  @field('email') email?: string;
  @field('phone_number') phoneNumber?: string;
  @readonly @date('created_at') createdAt!: Date;
  @date('updated_at') updatedAt!: Date;
  @field('is_deleted') isDeleted!: boolean;
}