---
sidebar_position: 6
title: Intercepting HTTP Responses
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Intercepting HTTP Responses

In some cases, you may need to inspect the raw HTTP response from the server and skip the automatic deserialization. This is useful for:

- Handling responses with non-standard status codes (e.g., `202 Accepted` for async operations)
- Accessing response headers
- Implementing custom polling logic

## Using NativeResponseHandler

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

Pass a `NativeResponseHandler` to capture the raw HTTP response:

```csharp
using Microsoft.Kiota.Abstractions;
using Microsoft.Kiota.Http.HttpClientLibrary;

public async Task<ObjectTree?> GetObjectTree(string fileUrn, string modelGuid)
{
    var api = client.Api;

    // Create a function that captures the raw response
    async Task<HttpResponseMessage> getTree()
    {
        var responseHandler = new NativeResponseHandler();

        await api.Designdata[fileUrn].Metadata[modelGuid].GetAsync(r =>
        {
            r.QueryParameters.Forceget = true;
            r.Headers.Add("ForceGet", "true");
            // Add the response handler to skip automatic deserialization
            r.Options.Add(new ResponseHandlerOption()
            {
                ResponseHandler = responseHandler
            });
        });

        return responseHandler.Value as HttpResponseMessage;
    }

    // Poll until the response is ready
    HttpResponseMessage response = await getTree();

    while (response.StatusCode == System.Net.HttpStatusCode.Created)
    {
        await Task.Delay(5000);
        response = await getTree();
    }

    // Now call again with default handling to get the deserialized result
    var objectTree = await api.Designdata[fileUrn].Metadata[modelGuid].GetAsync();

    return objectTree;
}
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
// Use a native response handler to access the raw response
const responseHandler = new NativeResponseHandler();

await client.api.designdata
  .byUrn(fileUrn)
  .metadata.byGuid(modelGuid)
  .get({
    requestOptions: {
      responseHandler,
    },
    queryParameters: {
      forceget: true,
    },
  });

const response = responseHandler.value as Response;
console.log(`Status: ${response.status}`);
console.log(`Headers: ${JSON.stringify([...response.headers])}`);
```

</TabItem>
<TabItem value="python" label="Python">

```python
from kiota_abstractions.native_response_handler import NativeResponseHandler
from kiota_abstractions.request_option import RequestOption

response_handler = NativeResponseHandler()

await client.api.designdata.by_urn(file_urn) \
    .metadata.by_guid(model_guid) \
    .get(request_configuration=lambda r: (
        r.options.append(ResponseHandlerOption(response_handler=response_handler))
    ))

raw_response = response_handler.value
print(f"Status: {raw_response.status_code}")
```

</TabItem>
</Tabs>

## When to Use

| Scenario | Approach |
|----------|----------|
| Standard API call | Use the default (automatic deserialization) |
| Async operation (202 polling) | Use `NativeResponseHandler` to check status codes |
| Access response headers | Use `NativeResponseHandler` |
| Custom error handling | Use try/catch (see [Error Handling](./error-handling)) |
| Large response streaming | Use `NativeResponseHandler` for chunked reading |
