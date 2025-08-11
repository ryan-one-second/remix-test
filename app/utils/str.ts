import type { AgentRechargeRequestStatus, HelpStatus } from "@app/services/types";

export function isStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) && value.every((item) => typeof item === "string")
  );
}

export function renderNameByLanguage(locale: string): string {
  if (locale === "cn" || locale === "tw") {
    return `zh-${locale.toUpperCase()}`;
  }
  return locale;
}

export function balanceLogMessage(logType: string) {
  switch (logType) {
    case "agent_take_balance": {
      return "received";
    }
    case "agent_give_balance": {
      return "collected";
    }
    case "admin_give_balance": {
      return "admin";
    }
    default: {
      return "";
    }
  }
}

export function getCode(): string {
  const today = new Date();

  const yyyy = today.getFullYear();
  const MM = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  const hh = String(today.getHours()).padStart(2, "0");
  const mm = String(today.getMinutes()).padStart(2, "0");
  const ss = String(today.getSeconds()).padStart(2, "0");
  const SSS = String(today.getMilliseconds()).padStart(3, "0");

  return `${yyyy}${MM}${dd}${hh}${mm}${ss}${SSS}`;
}

export const AGENT_RECHARGE_STATUS_LABELS: Record<
  AgentRechargeRequestStatus,
  string
> = {
  reg: "pending",
  remove: "declined",
  proceed: "proceed",
  complete: "approved",
};

export const AGENT_HELP_STATUS_LABELS: Record<HelpStatus, string> = {
  reg: "pending",
  remove: "support_closed",
  progress: "support_in_progress",
  complete: "support_resolved",
};

export function buildUrlParamsPlaceholders(params: Record<string, string>): string {
  return Object.entries(params)
    .map(([key, value]) =>
      key === 'method' ? `${key}=${value}` : `${key}={${key}}`
    )
    .join('&');
}

export function generateFetchCode(
  {
    functionName,
    method,
    params,
  }: {
    functionName: string;
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    params: Record<string, string>;
  }
) {
  const paramEntries = Object.entries(params)
    .map(([key, value]) => `  ${key}: '${value}'`)
    .join(',\n')

  const bodyLine = ['POST', 'PUT', 'PATCH'].includes(method)
    ? `      body: '',\n`
    : '';

  return `import { createHash } from "crypto";
    
// Function to generate MD5 hash
function hashMd5(data) {
    return createHash('md5').update(data, 'utf-8').digest('hex');
}

// Replace with actual values
const token = 'your_bearer_token_here';
const params = new URLSearchParams({
${paramEntries}
});

// Create the MD5 hash using the raw query string
const hash = hashMd5(params.toString() + token);

// Append the hash to the query string
params.append('hash', hash);

// Final full URL
const url = \`${process.env.NEXT_PUBLIC_TEST_API_URL}?\${params.toString()}\`;

// Send ${method} request
async function ${functionName}() {
  try {
    const response = await fetch(url, {
      method: '${method}',
      headers: {
        'Authorization': \`Bearer \${token}\`,
        'Content-Type': 'text/plain'
      },
${bodyLine}    });

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Request failed:', error);
  }
}`
}