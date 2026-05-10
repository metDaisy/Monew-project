import {cursorApi} from "@/common/api/cursor.api";
import ApiConfig from "@/config/api.config";
import {UserDto} from "@/common/dto/entity.dto";
import {getTag} from "@/common/utils/common";

export function readNotifications(userDto: UserDto): void {
  cursorApi({
    url: ApiConfig.url.getNotification,
    userId: userDto.id,
    tag: getTag(ApiConfig.tag.getNotification)
  });
}
