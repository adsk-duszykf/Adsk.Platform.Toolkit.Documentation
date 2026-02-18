---
sidebar_position: 4
title: Logging
---

# Logging

The SDK does not include built-in logging functionality, but you can bring your own implementation by customizing the HTTP client pipeline.

## Adding Logging

See the [Custom HttpClient](./custom-httpclient) guide for a complete example of how to inject logging middleware into the SDK's HTTP pipeline.

The recommended approach is to create a `DelegatingHandler` that intercepts all requests and responses:

```csharp
public class LoggingHandler : DelegatingHandler
{
    protected override async Task<HttpResponseMessage> SendAsync(
        HttpRequestMessage request,
        CancellationToken cancellationToken)
    {
        Console.WriteLine($"Request: {request.Method} {request.RequestUri}");

        var response = await base.SendAsync(request, cancellationToken);

        Console.WriteLine($"Response: {response.StatusCode}");

        return response;
    }
}
```

This pattern works for any logging framework (Serilog, NLog, Microsoft.Extensions.Logging, etc.) and can be adapted for TypeScript and Python using their respective HTTP middleware patterns.
