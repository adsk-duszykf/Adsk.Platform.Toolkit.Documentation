---
sidebar_position: 5
title: Custom HttpClient
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Customizing the HTTP Client

You can pass your own HTTP client to any service client constructor. This allows you to add custom middleware for logging, monitoring, caching, or any other cross-cutting concern.

## Adding Middleware

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

### Using the HttpClient Factory

```csharp
using Autodesk.Common.HttpClientLibrary;

async Task<string> getAccessToken()
{
    // return access token with your logic
}

// Create a custom HttpClient with middleware
var customHttpClient = CreateCustomHttpClient();

// Pass it to any service client
var dmClient = new DataManagementClient(getAccessToken, customHttpClient);

var hubs = await dmClient.DataMgtApi.Project.V1.Hubs.GetAsync();
```

### Creating a Custom HttpClient

```csharp
public static HttpClient CreateCustomHttpClient()
{
    // Get the SDK default middleware (Retry, error handling, etc.)
    var handlers = CreateDefaultHandlers();

    // Add your custom middleware
    handlers.Add(new LoggingHandler());

    var defaultFinalHandler = GetDefaultHttpMessageHandler();

    // Chain the middleware pipeline
    var httpMessageHandler =
        ChainHandlersCollectionAndGetFirstLink(
            defaultFinalHandler, [.. handlers])
        ?? defaultFinalHandler;

    return new HttpClient(httpMessageHandler);
}
```

### Logging Handler Example

```csharp
/// <summary>
/// A custom DelegatingHandler that logs request and response details.
/// </summary>
public class LoggingHandler : DelegatingHandler
{
    protected override async Task<HttpResponseMessage> SendAsync(
        HttpRequestMessage request,
        CancellationToken cancellationToken)
    {
        Trace.TraceInformation($"Request: {request.Method} {request.RequestUri}");

        var response = await base.SendAsync(request, cancellationToken);

        if (!response.IsSuccessStatusCode)
        {
            var errorMessage = await response.Content.ReadAsStringAsync(cancellationToken);
            Trace.TraceError(
                $"Error {response.StatusCode}: {request.Method} {request.RequestUri} - {errorMessage}");
        }

        return response;
    }
}
```

### Using Kiota's HttpClient Factory

For more control, you can use Kiota's `KiotaClientFactory` directly:

```csharp
var handler = new HttpClientHandler();
var logger = new LoggingHandler() { InnerHandler = handler };

var httpClient = KiotaClientFactory.Create(logger);

var auth = new BaseBearerTokenAuthenticationProvider(new Auth());
var adapter = new HttpClientRequestAdapter(auth, null, null, httpClient);
var client = new DataManagementClient(adapter);
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { createHttpClient } from "@adsk-platform/httpclient";

// Create a custom HTTP client with middleware
const httpClient = createHttpClient({
  middleware: [
    {
      name: "logger",
      pre: async (url, init) => {
        console.log(`Request: ${init?.method} ${url}`);
        return [url, init];
      },
      post: async (response) => {
        console.log(`Response: ${response.status}`);
        return response;
      },
    },
  ],
});

const dmClient = new DataManagementClient(getAccessToken, { httpClient });
```

</TabItem>
<TabItem value="python" label="Python">

```python
import httpx
from autodesk_common_httpclient import create_http_client

# Create a custom transport with logging
class LoggingTransport(httpx.AsyncBaseTransport):
    def __init__(self, transport):
        self._transport = transport

    async def handle_async_request(self, request):
        print(f"Request: {request.method} {request.url}")
        response = await self._transport.handle_async_request(request)
        print(f"Response: {response.status_code}")
        return response

# Use with the SDK
http_client = create_http_client(
    get_access_token,
    transport=LoggingTransport(httpx.AsyncHTTPTransport())
)
```

</TabItem>
</Tabs>

## Middleware Pipeline

The SDK uses a middleware pipeline (similar to ASP.NET Core middleware). Each middleware can:

1. **Inspect/modify the request** before it's sent
2. **Call the next handler** in the chain
3. **Inspect/modify the response** before it's returned

```mermaid
flowchart LR
    A[Your Code] --> B[Auth Middleware]
    B --> C[Retry Middleware]
    C --> D[Rate Limit Middleware]
    D --> E[Your Custom Middleware]
    E --> F[HTTP Handler]
    F --> G[APS API]
```

## Default Middleware

The SDK includes these middleware by default:

| Middleware | Description |
|-----------|-------------|
| Authentication | Adds the Bearer token header |
| Retry | Retries on transient failures with exponential backoff |
| Error Handler | Converts HTTP errors to typed exceptions |
| Rate Limit | Handles 429 responses with retry-after |
