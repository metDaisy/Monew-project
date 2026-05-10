import { Options } from "k6/options";
import { generateThresholds } from "@/config/common.config";
import ApiConfig from "@/config/api.config";

export const ApiOptions: Options = {
  scenarios: {
    common_api_test: {
      executor: 'shared-iterations',
      vus: 10,
      iterations: 1000,
      maxDuration: '10m',
    }
  },
  thresholds: generateThresholds(Object.values(ApiConfig.tag)),
  summaryTrendStats: ['avg', 'min', 'med', 'max', 'p(90)', 'p(95)', 'p(99)'],
};

export default ApiOptions;
