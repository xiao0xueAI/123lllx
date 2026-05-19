export default async (request, context) => {
  const url = new URL(request.url);
  const discoursePath = url.pathname.replace(/^\/forum/, '');
  const discourseUrl = `https://abc123.discourse.group${discoursePath}${url.search}`;
  
  const response = await fetch(discourseUrl, {
    headers: request.headers,
  });
  
  // Create a new response with modified headers
  const newHeaders = new Headers(response.headers);
  newHeaders.delete('x-frame-options');
  newHeaders.set('content-security-policy', "frame-ancestors *; upgrade-insecure-requests");
  
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: newHeaders,
  });
};
