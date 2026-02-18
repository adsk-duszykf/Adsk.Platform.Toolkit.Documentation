---
sidebar_position: 2
title: Rate Limit Handling
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Rate Limit Handling

When you exceed the API rate limits, you may receive a `429 Too Many Requests` error. The SDK provides two approaches to handle this.

## Solution 1: Reactive (Default)

The built-in HTTP client automatically handles `429` errors by retrying the request after the delay specified in the `Retry-After` header. If no header is present, it uses exponential backoff.

:::info No Configuration Required
This behavior is enabled by default in all SDK clients across all languages.
:::

## Solution 2: Proactive Rate Limiting

In addition to the reactive approach, you can configure a maximum concurrent request limit to avoid hitting the rate limit in the first place.

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

```csharp
using Autodesk.Common.HttpClientLibrary;

// Create an HttpClient with rate limiting middleware
// Limit to 40 requests per minute per endpoint
var requestTimeWindow = TimeSpan.FromMinutes(1);
var httpClient = HttpClientFactory.Create((40, requestTimeWindow));

async Task<string> getAccessToken()
{
    // return access token with your logic
}

// Pass the customized HttpClient to the service client
var dmClient = new DataManagementClient(getAccessToken, httpClient);

// Now 100 parallel requests won't hit the rate limit
// because the client throttles to 40 requests/minute
var tasks = new List<Task>();
for (int i = 0; i < 100; i++)
{
    tasks.Add(dmClient.DataMgtApi.Project.V1.Hubs.GetAsync());
}
await Task.WhenAll(tasks);
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { createHttpClient } from "@adsk-platform/httpclient";

// Create an HTTP client with rate limiting
const httpClient = createHttpClient({
  rateLimit: {
    maxConcurrentRequests: 40,
    timeWindowMs: 60_000, // 1 minute
  },
});

const dmClient = new DataManagementClient(getAccessToken, { httpClient });
```

</TabItem>
<TabItem value="python" label="Python">

```python
from autodesk_common_httpclient import create_http_client

# Create an HTTP client with rate limiting
http_client = create_http_client(
    get_access_token,
    max_concurrent_requests=40,
    time_window_seconds=60
)
```

</TabItem>
</Tabs>

## Best Practices

1. **Start with the reactive approach** — it handles most cases automatically
2. **Add proactive limiting** for batch operations where you send many parallel requests
3. **Monitor your usage** — check `Retry-After` headers and adjust limits accordingly
4. **Use per-service limits** — different APS services have different rate limits
