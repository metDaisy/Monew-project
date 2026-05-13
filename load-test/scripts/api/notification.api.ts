import { cursorApi } from '@/common/api/cursor.api';
import ApiConfig from '@/config/api.config';
import { getTag } from '@/common/utils/common.utils';

export function readNotifications(userId: string): void {
  cursorApi({
    url: ApiConfig.url.getNotification,
    userId: userId,
    tag: getTag(ApiConfig.tag.getNotification),
  });
}
