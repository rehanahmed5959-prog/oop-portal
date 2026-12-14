const runHandler = require("../api/run.js");

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/run") return env.ASSETS.fetch(request);

    const headers = {};
    request.headers.forEach((value, name) => {
      headers[name.toLowerCase()] = value;
    });
    const req = {
      method: request.method,
      url: request.url,
      headers,
      socket: { remoteAddress: headers["cf-connecting-ip"] || "?" }
    };
    if (request.method === "POST") req.body = await request.text();

    const response = { statusCode: 200, headers: new Headers(), body: "" };
    const res = {
      setHeader(name, value) {
        response.headers.set(name, value);
      },
      end(body) {
        response.body = body || "";
      }
    };
    await runHandler(req, res, env);
    return new Response(response.body, {
      status: response.statusCode,
      headers: response.headers
    });
  }
};
