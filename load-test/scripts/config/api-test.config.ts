import { Options } from 'k6/options';
import ApiConfig from '@/config/api.config';
import { generateThresholds } from '@/common/utils/config.utils';

export const ApiOptions: Options = {
  scenarios: {
    common_api_test: {
      executor: 'shared-iterations',
      vus: 100,
      iterations: 100000,
      maxDuration: '10m',
    },
  },
  thresholds: generateThresholds(Object.values(ApiConfig.tag), ['common_api_test']),
  summaryTrendStats: ['avg', 'min', 'med', 'max', 'p(90)', 'p(95)', 'p(99)'],
};

export default ApiOptions;
