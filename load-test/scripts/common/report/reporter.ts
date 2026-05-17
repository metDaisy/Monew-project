import { reportCss } from './report.css';
import { reportScripts } from './report.scripts.js';

interface ApiMetric {
  api: string;
  avg: number;
  p95: number;
  p99: number;
  rps: number;
  tps: number;
  errorRate: number;
}

interface GlobalSummary {
  vusMax: number;
  globalRps: string;
  globalTps: string;
  globalErrorRate: string;
  globalP99: string;
}

export function generateReport(data: any, vus: number): string {
  try {
    const metrics = data?.metrics || {};
    const scenarios = parseMetricsToScenarios(metrics);
    const summary = calculateGlobalSummary(metrics, scenarios);

    if (Object.keys(scenarios).length === 0) {
      return generateErrorHtml('상세 API 태그 데이터가 없습니다. thresholds 설정을 확인하세요.');
    }

    const htmlBody = generateHtmlBody(summary, scenarios, vus);
    return wrapWithHtmlTemplate(htmlBody);
  } catch (e) {
    return generateErrorHtml(String(e));
  }
}

function parseMetricsToScenarios(metrics: any): Record<string, ApiMetric[]> {
  const scenarios: Record<string, ApiMetric[]> = {};

  for (const [key, value] of Object.entries(metrics)) {
    if (key.startsWith('http_req_duration{') && key.includes('name:[')) {
      const match = key.match(/name:\[(.*?)\]\s+\[(.*?)\]/);
      if (!match) continue;

      const scenarioName = match[1];
      const apiName = match[2];

      if (!scenarios[scenarioName]) scenarios[scenarioName] = [];

      const duration = (value as any)?.values || {};
      const reqs = (metrics[key.replace('http_req_duration', 'http_reqs')] as any)?.values || {};
      const fails =
        (metrics[key.replace('http_req_duration', 'http_req_failed')] as any)?.values || {};

      const scenarioTps =
        (metrics[`iterations{scenario:${scenarioName}}`] as any)?.values?.rate ||
        (metrics['iterations'] as any)?.values?.rate ||
        0;

      scenarios[scenarioName].push({
        api: apiName,
        avg: duration.avg || 0,
        p95: duration['p(95)'] || 0,
        p99: duration['p(99)'] || 0,
        rps: reqs.rate || 0,
        tps: scenarioTps,
        errorRate: fails.rate || 0,
      });
    }
  }
  return scenarios;
}

function calculateGlobalSummary(
  metrics: any,
  scenarios: Record<string, ApiMetric[]>,
): GlobalSummary {
  let totalRps = 0,
    totalTps = 0,
    errorSum = 0,
    p99Sum = 0,
    apiCount = 0;

  for (const [name, apis] of Object.entries(scenarios)) {
    if (name === 'data_generation') continue; // 제외 시나리오

    if (apis.length > 0 && totalTps === 0) {
      totalTps = apis[0].tps;
    }

    apis.forEach((api) => {
      totalRps += api.rps;
      errorSum += api.errorRate;
      p99Sum += api.p99;
      apiCount++;
    });
  }

  return {
    vusMax: metrics.vus_max?.values?.value || 0,
    globalRps: totalRps.toFixed(2),
    globalTps: totalTps.toFixed(2),
    globalErrorRate: apiCount > 0 ? ((errorSum / apiCount) * 100).toFixed(2) : '0.00',
    globalP99: apiCount > 0 ? (p99Sum / apiCount).toFixed(2) : '0.00',
  };
}

function generateHtmlBody(
  summary: GlobalSummary,
  scenarios: Record<string, ApiMetric[]>,
  vus: number,
): string {
  let apiRows = '';

  const sortedScenarios = Object.entries(scenarios).sort(([nameA], [nameB]) => {
    if (nameA.includes('load_test') || nameA.includes('api_test')) return -1;
    if (nameB.includes('load_test') || nameB.includes('api_test')) return 1;
    return 0;
  });

  for (const [scenario, apis] of sortedScenarios) {
    if (apis.length === 0) continue;

    const sumRps = apis.reduce((sum, api) => sum + api.rps, 0);
    const scenarioTps = apis[0].tps; // 동일 시나리오면 TPS는 같습니다.
    const avgAvg = apis.reduce((sum, api) => sum + api.avg, 0) / apis.length;
    const avgP95 = apis.reduce((sum, api) => sum + api.p95, 0) / apis.length;
    const avgP99 = apis.reduce((sum, api) => sum + api.p99, 0) / apis.length;
    const avgErr = apis.reduce((sum, api) => sum + api.errorRate, 0) / apis.length;

    const displayScenarioName = scenario.includes('test') ? `${scenario} (VU: ${vus})` : scenario;

    apiRows += `
      <tr class="summary-row" onclick="toggleDetails('${scenario}')" title="클릭하여 세부 API 보기">
        <td style="text-align: left; padding-left: 15px;">▶ <b>${displayScenarioName}</b></td>
        <td><b>* (통합 지표)</b></td>
        <td><b>${avgAvg.toFixed(2)}</b></td>
        <td><b>${avgP95.toFixed(2)}</b></td>
        <td><b>${avgP99.toFixed(2)}</b></td>
        <td class="highlight-rps"><b>${sumRps.toFixed(2)}</b></td>
        <td class="highlight-tps"><b>${scenarioTps.toFixed(2)}</b></td>
        <td class="${avgErr > 0 ? 'error' : 'success'}"><b>${(avgErr * 100).toFixed(2)}%</b></td>
      </tr>
    `;

    for (const api of apis) {
      apiRows += `
        <tr class="detail-row-${scenario}">
          <td style="color: #7f8c8d; text-align: right;">└─</td>
          <td style="text-align: left;">${api.api}</td>
          <td>${api.avg.toFixed(2)}</td>
          <td>${api.p95.toFixed(2)}</td>
          <td>${api.p99.toFixed(2)}</td>
          <td class="highlight-rps">${api.rps.toFixed(2)}</td>
          <td style="color: #bdc3c7;">-</td> <td class="${api.errorRate > 0 ? 'error' : ''}">${(api.errorRate * 100).toFixed(2)}%</td>
        </tr>
      `;
    }
  }

  return `
    <h1>🚀 Monew 성능 테스트 결과 리포트</h1>
    
    <details open>
      <summary>📊 글로벌 핵심 요약 (Global Summary)</summary>
      <table>
        <tr>
          <th>최대 가상 유저 (VUs)</th>
          <th>글로벌 응답 속도 (p99 평균)</th>
          <th>전체 RPS (HTTP 요청/초)</th>
          <th>전체 TPS (시나리오 완료/초)</th>
          <th>글로벌 에러율</th>
        </tr>
        <tr>
          <td><b>${summary.vusMax} 명</b></td>
          <td><b>${summary.globalP99} ms</b></td>
          <td class="highlight-rps"><b>${summary.globalRps}</b></td>
          <td class="highlight-tps"><b>${summary.globalTps}</b></td>
          <td class="${Number(summary.globalErrorRate) > 0 ? 'error' : 'success'}"><b>${summary.globalErrorRate} %</b></td>
        </tr>
      </table>
    </details>

    <details open>
      <summary>▶ 시나리오 및 API별 상세 지표 (상단 행 클릭 시 접기/펴기)</summary>
      <table>
        <tr>
          <th style="width: 18%;">시나리오 (Scenario)</th>
          <th style="width: 25%;">API (Method / URI)</th>
          <th>평균 (ms)</th>
          <th>p95 (ms)</th>
          <th>p99 (ms)</th>
          <th>RPS (Reqs/s)</th>
          <th>TPS (Trans/s)</th>
          <th>Error Rate (%)</th>
        </tr>
        ${apiRows}
      </table>
    </details>
  `;
}

export function wrapWithHtmlTemplate(bodyContent: string): string {
  return `<!DOCTYPE html><html lang="ko"><head>  <meta charset="UTF-8">  <title>Monew 성능 테스트 최종 리포트</title>  <style>${reportCss}</style>  <script>${reportScripts};</script></head><body>${bodyContent}</body></html>`;
}

function generateErrorHtml(message: string): string {
  return `<html lang="ko"><meta charset="UTF-8"><body><h1>리포트 생성 중 에러</h1><p style="color:red;">${message}</p></body></html>`;
}
