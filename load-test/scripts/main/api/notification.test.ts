import exec from 'k6/execution';
import { UserResponse } from '@/common/dto/response.dto';
import postgres from '@/common/repository/postgres.query';
import ApiOptions from '@/config/api-test.config';
import { readNotifications } from '@/api/notification.api';
import { textSummary } from 'https://jslib.k6.io/k6-summary/0.0.1/index.js';
import { generateReport } from '@/common/report/reporter';

export const options = ApiOptions;

export function setup(): UserResponse[] {
  const sql =
    'select user_id from notifications group by user_id order by count(user_id) DESC limit 100';
  return postgres<UserResponse>(sql);
}

export default function (data: UserResponse[]): void {
  const iter = exec.vu.iterationInInstance;
  const userId = data[iter % data.length].id;
  readNotifications(userId);
}

export function handleSummary(data: any) {
  const totalVUs = data.metrics.vus_max ? data.metrics.vus_max.values.max : 0;

  return {
    stdout: textSummary(data, { indent: ' ', enableColors: true }),
    '/test/test-report.html': generateReport(data, totalVUs),
  };
}
