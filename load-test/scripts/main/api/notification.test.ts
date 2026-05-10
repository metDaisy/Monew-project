import {UserResponse} from "@/common/dto/api.response";
import postgres, {close} from "@/setup/postgres.sql";
import ApiOptions from "@/config/api-test.config"
import {readNotifications} from "@/api/notification.api";

export const options = ApiOptions;

export function setup(): UserResponse[] {
  const sql = "select user_id from notifications group by user_id order by count(user_id) DESC limit 100";
  return postgres<UserResponse>(sql);
}

export default function (data: UserResponse[]): void {
  // readNotifications();
}

export function teardown(data: UserResponse[]): void {
  close();
}

