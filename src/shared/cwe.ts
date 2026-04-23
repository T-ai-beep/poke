export interface CweEntry {
  id: string;        // e.g. "CWE-79"
  name: string;
  url: string;
  defaultCvss: number;
}

export const CWE: Record<string, CweEntry> = {
  // Injection
  SQLi: {
    id: "CWE-89",
    name: "SQL Injection",
    url: "https://cwe.mitre.org/data/definitions/89.html",
    defaultCvss: 9.8,
  },
  XSS: {
    id: "CWE-79",
    name: "Cross-site Scripting",
    url: "https://cwe.mitre.org/data/definitions/79.html",
    defaultCvss: 7.2,
  },
  CommandInjection: {
    id: "CWE-78",
    name: "OS Command Injection",
    url: "https://cwe.mitre.org/data/definitions/78.html",
    defaultCvss: 9.8,
  },

  // Auth / Session
  BrokenAuth: {
    id: "CWE-287",
    name: "Improper Authentication",
    url: "https://cwe.mitre.org/data/definitions/287.html",
    defaultCvss: 8.8,
  },
  MissingAuthz: {
    id: "CWE-862",
    name: "Missing Authorization",
    url: "https://cwe.mitre.org/data/definitions/862.html",
    defaultCvss: 8.1,
  },
  SessionFixation: {
    id: "CWE-384",
    name: "Session Fixation",
    url: "https://cwe.mitre.org/data/definitions/384.html",
    defaultCvss: 7.5,
  },

  // Headers / Transport
  MissingCSP: {
    id: "CWE-1021",
    name: "Improper Restriction of Rendered UI Layers",
    url: "https://cwe.mitre.org/data/definitions/1021.html",
    defaultCvss: 5.4,
  },
  MissingHSTS: {
    id: "CWE-319",
    name: "Cleartext Transmission of Sensitive Information",
    url: "https://cwe.mitre.org/data/definitions/319.html",
    defaultCvss: 5.9,
  },
  Clickjacking: {
    id: "CWE-1021",
    name: "Improper Restriction of Rendered UI Layers or Frames",
    url: "https://cwe.mitre.org/data/definitions/1021.html",
    defaultCvss: 4.3,
  },

  // Cookies
  MissingHttpOnly: {
    id: "CWE-1004",
    name: "Sensitive Cookie Without 'HttpOnly' Flag",
    url: "https://cwe.mitre.org/data/definitions/1004.html",
    defaultCvss: 5.3,
  },
  MissingSecure: {
    id: "CWE-614",
    name: "Sensitive Cookie Without 'Secure' Attribute",
    url: "https://cwe.mitre.org/data/definitions/614.html",
    defaultCvss: 5.3,
  },

  // CORS
  CORS: {
    id: "CWE-942",
    name: "Permissive Cross-domain Policy",
    url: "https://cwe.mitre.org/data/definitions/942.html",
    defaultCvss: 7.5,
  },

  // SSRF
  SSRF: {
    id: "CWE-918",
    name: "Server-Side Request Forgery",
    url: "https://cwe.mitre.org/data/definitions/918.html",
    defaultCvss: 9.1,
  },

  // Open Redirect
  OpenRedirect: {
    id: "CWE-601",
    name: "URL Redirection to Untrusted Site",
    url: "https://cwe.mitre.org/data/definitions/601.html",
    defaultCvss: 6.1,
  },

  // Info Disclosure
  InfoDisclosure: {
    id: "CWE-200",
    name: "Exposure of Sensitive Information to an Unauthorized Actor",
    url: "https://cwe.mitre.org/data/definitions/200.html",
    defaultCvss: 5.3,
  },
  StackTrace: {
    id: "CWE-209",
    name: "Generation of Error Message Containing Sensitive Information",
    url: "https://cwe.mitre.org/data/definitions/209.html",
    defaultCvss: 5.3,
  },

  // Secrets
  HardcodedSecret: {
    id: "CWE-798",
    name: "Use of Hard-coded Credentials",
    url: "https://cwe.mitre.org/data/definitions/798.html",
    defaultCvss: 9.8,
  },

  // GraphQL
  GraphQLIntrospection: {
    id: "CWE-200",
    name: "Exposure of Sensitive Information",
    url: "https://cwe.mitre.org/data/definitions/200.html",
    defaultCvss: 5.3,
  },

  // Prototype Pollution
  PrototypePollution: {
    id: "CWE-1321",
    name: "Improperly Controlled Modification of Object Attribute",
    url: "https://cwe.mitre.org/data/definitions/1321.html",
    defaultCvss: 8.1,
  },

  // Deserialization
  UnsafeDeserialize: {
    id: "CWE-502",
    name: "Deserialization of Untrusted Data",
    url: "https://cwe.mitre.org/data/definitions/502.html",
    defaultCvss: 9.8,
  },

  // Rate limiting
  MissingRateLimit: {
    id: "CWE-307",
    name: "Improper Restriction of Excessive Authentication Attempts",
    url: "https://cwe.mitre.org/data/definitions/307.html",
    defaultCvss: 7.5,
  },
};

/** Look up a CWE entry by key, returning undefined if not found. */
export function getCwe(key: keyof typeof CWE): CweEntry | undefined {
  return CWE[key];
}
