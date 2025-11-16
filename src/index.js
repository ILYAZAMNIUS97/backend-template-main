const http = require("http");
const { getUsers } = require("./modules/users");

const PORT = process.env.PORT || 3000;
const HOST = "127.0.0.1";

const server = http.createServer((request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const params = url.searchParams;

  // Проверка параметра hello
  if (params.has("hello")) {
    const name = params.get("hello");
    if (name && name.trim() !== "") {
      response.statusCode = 200;
      response.setHeader("Content-Type", "text/plain");
      response.end(`Hello, ${name}.`);
      return;
    } else {
      response.statusCode = 400;
      response.setHeader("Content-Type", "text/plain");
      response.end("Enter a name");
      return;
    }
  }

  // Проверка параметра users
  if (params.has("users")) {
    try {
      const usersData = getUsers();
      response.statusCode = 200;
      response.setHeader("Content-Type", "application/json");
      response.end(usersData);
      return;
    } catch (error) {
      response.statusCode = 500;
      response.end();
      return;
    }
  }

  // Если никакие параметры не переданы
  if (params.toString() === "") {
    response.statusCode = 200;
    response.setHeader("Content-Type", "text/plain");
    response.end("Hello, World!");
    return;
  }

  // Если переданы какие-либо другие параметры
  response.statusCode = 500;
  response.end();
});

server.listen(PORT, HOST, () => {
  console.log(`Server is running on http://${HOST}:${PORT}`);
});
