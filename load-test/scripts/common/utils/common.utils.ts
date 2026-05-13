import exec from 'k6/execution';
import {sleep} from "k6";
import {randomIntBetween} from "https://jslib.k6.io/k6-utils/1.6.0/index.js";

export function resolveUrl(url: string, params: Record<string, string>): string {
  return Object.entries(params).reduce(
      (acc, [key, value]) => acc.replaceAll(key, value), url
  );
}

export function getTag(tag: string): string {
  const scenario = exec.scenario.name || 'setup';
  return `[${scenario}] [${tag}]`;
}

export function randomThinkTime(min: number, max: number) {
  sleep(randomIntBetween(min, max));
}
