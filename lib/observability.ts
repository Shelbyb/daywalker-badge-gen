export function logEvent(event: string, fields: Record<string, unknown> = {}) {
  console.info(JSON.stringify({ event, ...fields, at: new Date().toISOString() }));
}

export function logError(event: string, error: unknown, fields: Record<string, unknown> = {}) {
  console.error(JSON.stringify({ event, error: error instanceof Error ? error.message : String(error), ...fields, at: new Date().toISOString() }));
}
