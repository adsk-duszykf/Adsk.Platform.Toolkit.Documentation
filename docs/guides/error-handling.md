---
sidebar_position: 1
title: Error Handling
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Error Handling

The APS SDK provides a consistent approach to error handling across all API calls. When an API request fails (HTTP status ≥ 400), the SDK's built-in `ErrorHandler` middleware intercepts the response and throws an exception containing detailed information about the failure.

## Error Information

Each error includes:

- **HTTP status code** — The response status code (e.g., 400, 401, 403, 404, 429)
- **Error message** — A human-readable description including the request URL and response body
- **Error context** — An `ErrorContext` object with the full request and response details:
  - Request URL, method, and headers
  - Request body (buffered before sending)
  - Response headers and body

## Basic Error Handling

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

```csharp
try
{
    var hubs = await dmClient.DataMgtApi.Project.V1.Hubs.GetAsync();
}
catch (HttpRequestException ex)
{
    Console.WriteLine($"Error: {ex.Message}");
    Console.WriteLine($"Status Code: {ex.StatusCode}");
}
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
try {
  const hubs = await dmClient.dataMgtApi.project.v1.hubs.get();
} catch (error) {
  if (error instanceof ApiError) {
    console.error(`Status: ${error.responseStatusCode}`);
    console.error(`Message: ${error.message}`);
  }
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
import httpx

try:
    issues = await client.issues.projects[project_id].issues.get()
except httpx.HTTPStatusError as e:
    print(f"Status: {e.response.status_code}")
    print(f"Message: {e}")
```

</TabItem>
</Tabs>

## Accessing the Error Context

When the `ErrorHandler` middleware raises an error, it attaches an `ErrorContext` object containing the full request and response details. This is useful for logging, debugging, or forwarding error details.

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

The `ErrorContext` is attached to the exception's `Data` dictionary under the `"context"` key:

```csharp
catch (HttpRequestException ex)
{
    Console.WriteLine($"Error: {ex.Message}");
    Console.WriteLine($"Status Code: {ex.StatusCode}");

    if (ex.Data["context"] is ErrorContext context)
    {
        Console.WriteLine($"Request URL: {context.RequestUri}");
        Console.WriteLine($"Request Method: {context.RequestMethod}");

        // Read the response body from the buffered stream
        if (context.ResponseContent is Stream responseStream)
        {
            using var reader = new StreamReader(responseStream);
            var responseBody = await reader.ReadToEndAsync();
            Console.WriteLine($"Response Body: {responseBody}");
        }

        // Read the request body from the buffered stream
        if (context.RequestContent is Stream requestStream)
        {
            using var reader = new StreamReader(requestStream);
            var requestBody = await reader.ReadToEndAsync();
            Console.WriteLine($"Request Body: {requestBody}");
        }
    }
}
```

The `ErrorContext` record contains:

| Property | Type | Description |
|----------|------|-------------|
| `RequestUri` | `Uri?` | The request URL |
| `RequestMethod` | `HttpMethod?` | The HTTP method (GET, POST, etc.) |
| `RequestHeaders` | `HttpRequestHeaders?` | The request headers |
| `RequestContent` | `Stream?` | The buffered request body |
| `ResponseHeaders` | `HttpResponseHeaders?` | The response headers |
| `ResponseContent` | `Stream?` | The buffered response body |

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
catch (error) {
  if (error instanceof ApiError) {
    console.error(`Status: ${error.responseStatusCode}`);
    console.error(`Response body: ${error.message}`);
  }
}
```

</TabItem>
<TabItem value="python" label="Python">

The `ErrorContext` is attached to the exception as a `.context` attribute:

```python
import httpx
from autodesk_common_httpclient import ErrorContext

try:
    issues = await client.issues.projects[project_id].issues.get()
except httpx.HTTPStatusError as e:
    print(f"Status: {e.response.status_code}")
    print(f"Message: {e}")

    context: ErrorContext = e.context  # type: ignore
    print(f"Request URL: {context.request_url}")
    print(f"Request Method: {context.request_method}")
    print(f"Request Headers: {context.request_headers}")
    print(f"Response Headers: {context.response_headers}")

    if context.request_content:
        print(f"Request Body: {context.request_content.decode()}")
    if context.response_content:
        print(f"Response Body: {context.response_content.decode()}")
```

The `ErrorContext` dataclass contains:

| Field | Type | Description |
|-------|------|-------------|
| `request_url` | `str \| None` | The request URL |
| `request_method` | `str \| None` | The HTTP method (GET, POST, etc.) |
| `request_headers` | `dict[str, str]` | The request headers |
| `request_content` | `bytes \| None` | The buffered request body |
| `response_headers` | `dict[str, str]` | The response headers |
| `response_content` | `bytes \| None` | The buffered response body |

</TabItem>
</Tabs>
