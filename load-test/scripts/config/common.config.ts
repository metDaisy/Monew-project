export function generateThresholds(tags: string[]): Record<string, string[]> {
  const threshold: Record<string, string[]> = {};
  tags.forEach(tag => {
    threshold[`http_req_duration{${tag}}`] = ['p(95)>=0'];
    threshold[`http_reqs{${tag}}`] = ['count>=0'];
    threshold[`http_req_failed{${tag}}`] = ['rate>=0'];
  });
  return threshold;
}
