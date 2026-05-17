import { GetRequest } from '@/common/dto/request.dto';
import { CursorResponse } from '@/common/dto/response.dto';
import { get } from '@/common/utils/http-client.utils';
import { resolveUrl } from '@/common/utils/common.utils';
import { randomIntBetween } from 'https://jslib.k6.io/k6-utils/1.6.0/index.js';

export function cursorApi(request: GetRequest, count?: number | null): void {
  if (count == null) {
    count = 987654321;
  }
  let limit = randomIntBetween(1, 30);
  let hasNext = true;
  let cursor = '';
  let after = '';
  let url = resolveUrl(request.url, {
    '{cursor}': cursor,
    '{after}': after,
    '{limit}': limit.toString(),
  });
  while (hasNext && count > 0) {
    const result = get<CursorResponse<any>>(url, request.userId, request.tag);
    count--;
    hasNext = result.hasNext;
    cursor = result.nextCursor;
    after = result.nextAfter + 'Z';
    limit = randomIntBetween(1, 30);
    url = resolveUrl(request.url, {
      '{cursor}': cursor,
      '{after}': after,
      '{limit}': limit.toString(),
    });
  }
}
