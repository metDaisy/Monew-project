import exec from 'k6/execution';
import postgres from '@/common/repository/postgres.query';
import ApiOptions from '@/config/api-test.config';
import { readNotifications } from '@/api/notification.api';
import { textSummary } from 'https://jslib.k6.io/k6-summary/0.0.1/index.js';
import { generateReport } from '@/common/report/reporter';

export const options = ApiOptions;

export function setup(): string[] {
  const sql =
    'select user_id::text from notifications group by user_id order by count(user_id) DESC limit 100';
  const results = postgres<{ user_id: string }>(sql);
  return results.map((row) => row.user_id);
}

export default function (userIds: string[]): void {
  const iter = exec.vu.iterationInInstance;
  const userId = userIds[iter % userIds.length];
  readNotifications(userId);
}

export function handleSummary(data: any) {
  const totalVUs = data.metrics.vus_max ? data.metrics.vus_max.values.max : 0;
  return {
    stdout: textSummary(data, { indent: ' ', enableColors: true }),
    'test-report.html': generateReport(data, totalVUs),
  };
}
