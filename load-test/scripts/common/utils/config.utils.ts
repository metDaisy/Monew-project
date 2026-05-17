export function generateThresholds(tags: string[], scenarios: string[]): Record<string, string[]> {
  const threshold: Record<string, string[]> = {};
  for (let tag of tags) {
    for (let scenario of scenarios) {
      threshold[`http_req_duration{name:[${scenario}] [${tag}]}`] = ['p(95)>=0'];
      threshold[`http_reqs{name:[${scenarios}] [${tag}]}`] = ['count>=0'];
      threshold[`http_req_failed{name:[${scenario}] [${tag}]}`] = ['rate>=0'];
    }
  }
  return threshold;
}
