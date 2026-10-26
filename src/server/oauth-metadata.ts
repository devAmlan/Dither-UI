// Pure builders for the OAuth discovery documents agents read before signing in. Kept free of Worker imports so tests can run them in Node.

export const OAuthPath = {
  AuthorizationServer: '/.well-known/oauth-authorization-server',
  ProtectedResource: '/.well-known/oauth-protected-resource',
  DeviceCode: '/api/auth/device/code',
  DeviceToken: '/api/auth/device/token',
  DeviceVerify: '/device',
} as const

export const DeviceGrant = 'urn:ietf:params:oauth:grant-type:device_code'
export const DeviceCodeLifetimeSeconds = 900
export const DevicePollSeconds = 5
export const SessionTokenType = 'Bearer'

/** Public clients with no pre-registration: any short, URL-safe name is accepted, and the user sees it before approving. */
const ClientIdPattern = /^[A-Za-z0-9._:-]{1,64}$/
export const isValidClientId = (clientId: string) => ClientIdPattern.test(clientId)

/** RFC 8414 authorization server metadata for the device flow. There is no authorization endpoint because no supported grant uses one. */
export function buildAuthorizationServerMetadata(origin: string) {
  return {
    issuer: origin,
    device_authorization_endpoint: `${origin}${OAuthPath.DeviceCode}`,
    token_endpoint: `${origin}${OAuthPath.DeviceToken}`,
    grant_types_supported: [DeviceGrant],
    response_types_supported: [] as string[],
    token_endpoint_auth_methods_supported: ['none'],
    service_documentation: `${origin}/docs/ai-agents`,
  }
}

/** RFC 9728 protected resource metadata: the registry and API accept Bearer tokens issued by this origin. */
export function buildProtectedResourceMetadata(origin: string) {
  return {
    resource: origin,
    authorization_servers: [origin],
    bearer_methods_supported: ['header'],
    resource_documentation: `${origin}/docs/ai-agents`,
  }
}

/** RFC 9728 section 5.1: the `WWW-Authenticate` value that points an unauthenticated client at the resource metadata. */
export const buildBearerChallenge = (origin: string) => `Bearer resource_metadata="${origin}${OAuthPath.ProtectedResource}"`

/** Tokens minted by `buildKey` in api-key.ts start with this; anything else is treated as an OAuth session token. */
export const ApiKeyPrefix = 'dui_'
export const isApiKeyToken = (token: string) => token.startsWith(ApiKeyPrefix)
