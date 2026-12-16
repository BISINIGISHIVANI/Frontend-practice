# Node.js Interview Q&A - Notion Ready

## 1. Difference between authorization and authentication?

**Answer:**  
Authentication and authorization are two important security concepts, but they solve different problems. **Authentication means verifying who the user is**, while **authorization means verifying what the user is allowed to access**.

For example, when a user logs in with an email and password, the application checks whether the credentials are correct. This process is authentication. After successful login, the system may generate a session or JWT token to identify that user in future requests.

Authorization comes after authentication. Once the user identity is known, the application checks permissions. For example, a normal user may view their own profile, but only an admin can delete users or access the admin dashboard.

In Node.js applications, authentication is commonly handled using packages like **bcrypt** for password hashing, **jsonwebtoken** for JWT-based authentication, and **passport.js** for different login strategies. Authorization is usually handled using middleware that checks user roles or permissions before allowing access to protected routes.

A strong interview line is: **authentication answers “Who are you?”, and authorization answers “What are you allowed to do?”** Both are required to build secure APIs.

```js
// Authorization example
if (user.role !== "admin") {
  return res.status(403).json({ message: "Access denied" });
}
```

---

## 2. Explain about Express.js.

**Answer:**  
Express.js is a lightweight and flexible web application framework for Node.js. It is used to build web servers, REST APIs, backend services, and full-stack applications. Node.js gives us the runtime to execute JavaScript on the server, but Express makes server-side development much easier by providing routing, middleware support, request handling, and response handling.

Without Express, we can still create a server using the built-in `http` module, but the code becomes longer and harder to maintain. Express simplifies this by allowing us to define routes like `GET`, `POST`, `PUT`, and `DELETE` easily.

One of the main strengths of Express is middleware. Middleware functions can process requests before they reach the final route handler. For example, we can use middleware for logging, authentication, parsing JSON body data, handling errors, and validating requests.

Express is commonly used with databases like MongoDB, MySQL, or PostgreSQL to create APIs. For example, in a Todo application, Express receives the request from the frontend, processes it, interacts with the database, and sends the response back.

In interviews, I would say: **Express.js is used to create clean, scalable, and maintainable backend APIs in Node.js with less boilerplate code.**

```js
const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});
```

---

## 3. What is an API and what is a REST API?

**Answer:**  
An API stands for **Application Programming Interface**. It is a way for two applications to communicate with each other. In web development, an API usually allows the frontend application, mobile app, or another service to communicate with the backend server.

For example, when a user clicks “Login” on a website, the frontend sends the email and password to a backend API. The backend validates the data and sends a response such as success, failure, or token.

A REST API is an API that follows REST principles. REST stands for **Representational State Transfer**. REST APIs use standard HTTP methods such as `GET`, `POST`, `PUT`, `PATCH`, and `DELETE` to perform operations on resources.

For example, in a Todo application, `/todos` can represent the todo resource. `GET /todos` gets all todos, `POST /todos` creates a new todo, `PUT /todos/:id` updates a todo, and `DELETE /todos/:id` deletes a todo.

A REST API usually returns data in JSON format. It is stateless, meaning each request should contain all the required information, such as authentication token, parameters, and request body.

In short, **an API is a communication bridge, and a REST API is a structured way of building APIs using HTTP standards.**

```js
app.get("/todos", getTodos);
app.post("/todos", createTodo);
app.put("/todos/:id", updateTodo);
app.delete("/todos/:id", deleteTodo);
```

---

## 4. What is NPM, and how is it used in modern JavaScript development?

**Answer:**  
NPM is the default package manager for Node.js. It is used to install, manage, update, and remove packages or libraries in JavaScript projects. In modern JavaScript development, we rarely build everything from scratch. Instead, we use existing packages for common requirements like creating servers, connecting databases, authentication, validation, testing, and logging.

For example, if I want to create a backend server, I can install Express using `npm install express`. If I want to hash passwords, I can install `bcrypt`. If I want to use environment variables, I can install `dotenv`.

NPM also manages project dependencies through the `package.json` file. This file stores information about the project, scripts, dependencies, and development dependencies. When another developer downloads the project, they can simply run `npm install`, and NPM will install all required packages.

NPM is also used to run scripts like starting the server, running tests, building the project, or running development tools.

In interviews, I would explain it like this: **NPM helps us reuse reliable packages, manage dependencies, and automate project commands, which makes JavaScript development faster and more maintainable.**

```bash
npm init -y
npm install express
npm install nodemon --save-dev
npm run dev
```

---

## 5. What is the full form of NPM?

**Answer:**  
The commonly used full form of NPM is **Node Package Manager**. It comes with Node.js installation and is mainly used to manage packages in JavaScript and Node.js projects.

NPM has two main meanings in practical development. First, it is a command-line tool that we use in the terminal to install and manage packages. Second, it is an online registry where thousands of open-source JavaScript packages are published.

For example, when we write `npm install express`, NPM downloads the Express package from the NPM registry and adds it to our project dependencies. It also updates the `package.json` and `package-lock.json` files.

NPM is very important in modern development because most Node.js projects depend on external libraries. Instead of writing everything manually, developers use tested packages for routing, authentication, database connection, validation, logging, and testing.

So, in an interview, I would answer: **NPM stands for Node Package Manager. It is used to install, manage, and run packages and scripts in Node.js and JavaScript projects.**

---

## 6. What is the scope of variables in a Node.js application?

**Answer:**  
Scope defines where a variable can be accessed in a program. In a Node.js application, variable scope works mostly like JavaScript, but Node.js also has module scope because every file is treated as a separate module.

There are mainly four types of scope we commonly discuss: **global scope, module scope, function scope, and block scope**.

A variable declared outside any function in a Node.js file is not automatically global to the entire application. It is scoped to that module/file. This is because Node.js wraps every file inside a function internally. If we want to share variables or functions between files, we use `module.exports` and `require`, or `export` and `import` in ES Modules.

Variables declared with `var` are function-scoped, while variables declared with `let` and `const` are block-scoped. Block scope means the variable is available only inside the block where it is declared, such as inside an `if` block or loop.

Node.js also has a `global` object, but we should avoid storing application-level data in global variables because it can create debugging issues, memory leaks, and unpredictable behavior.

In interviews, I would say: **Node.js variables follow JavaScript scoping rules, and each file has its own module scope by default.**

```js
const appName = "Todo App"; // module scope

function testScope() {
  let message = "Hello"; // function/block scope
  console.log(message);
}

module.exports = { appName };
```

---

## 7. What is Node.js, and why is it used?

**Answer:**  
Node.js is a JavaScript runtime environment that allows us to run JavaScript outside the browser. Traditionally, JavaScript was used only on the frontend inside browsers. Node.js made it possible to use JavaScript on the server side for backend development.

Node.js is built on Chrome’s V8 JavaScript engine, which makes it fast. It uses an event-driven, non-blocking I/O model, which means it can handle many requests efficiently without waiting for one operation to complete before starting another.

Node.js is mainly used to build REST APIs, real-time applications, chat applications, streaming services, microservices, command-line tools, and backend servers. It is especially useful for applications that perform many I/O operations, such as reading files, calling APIs, or interacting with databases.

One major advantage of Node.js is that both frontend and backend can use JavaScript. This makes development easier because one language can be used across the full stack.

In interviews, I would say: **Node.js is used to build fast, scalable, and efficient server-side applications using JavaScript. It is especially powerful for API development and real-time applications because of its non-blocking architecture.**

---

## 8. How do you use a package in Node.js?

**Answer:**  
To use a package in Node.js, first we install it using NPM, then import it into our file, and finally use its methods or features.

For example, if I want to use Express, I install it using `npm install express`. After installation, the package is added to the `node_modules` folder, and the dependency is recorded in `package.json`.

In CommonJS syntax, we use `require()` to import the package. In ES Module syntax, we use `import`. The choice depends on the project configuration. By default, many Node.js projects use CommonJS, but modern projects also use ES Modules by adding `"type": "module"` in `package.json`.

After importing the package, we can use it according to its documentation. For example, Express provides a function that creates an application instance. We can then define routes and start the server.

In interviews, I would say: **Using a package involves installing it, importing it, and using its exported functionality in our application.**

```bash
npm install express
```

```js
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Express");
});
```

---

## 9. Is Node.js single-threaded or multi-threaded?

**Answer:**  
Node.js is commonly called single-threaded because the JavaScript code runs on a single main thread. However, internally Node.js uses multiple threads through the libuv library for some background operations such as file system tasks, DNS lookup, crypto operations, and thread pool work.

The important point is that the main JavaScript execution happens in a single thread, but Node.js can still handle many concurrent requests using its event loop and non-blocking I/O model. Instead of creating a new thread for every request, Node.js registers callbacks and continues processing other tasks. When an asynchronous operation is completed, the callback is pushed back to the event loop for execution.

For CPU-heavy tasks, Node.js can struggle if everything runs on the main thread because one heavy task can block other requests. In such cases, we can use Worker Threads, clustering, or move CPU-heavy work to separate services.

So, in an interview, I would explain it carefully: **Node.js runs JavaScript on a single main thread, but it uses background threads internally for some asynchronous operations. Its event loop enables high concurrency without creating one thread per request.**

---

## 10. Write some common NPM commands and their purpose.

**Answer:**  
NPM provides many commands that are useful in Node.js development. The most common command is `npm init`, which creates a `package.json` file for the project. If we use `npm init -y`, it creates the file with default values.

To install a package, we use `npm install package-name`. For example, `npm install express` installs Express and adds it to the dependencies. If the package is needed only during development, we use `npm install package-name --save-dev`, such as installing `nodemon` or testing libraries.

To install all dependencies listed in `package.json`, we use `npm install`. To uninstall a package, we use `npm uninstall package-name`.

NPM scripts are also very useful. We define scripts inside `package.json`, such as `start`, `dev`, or `test`, and run them using `npm run script-name`.

In interviews, I would say: **NPM commands help initialize projects, install packages, manage dependencies, and run project scripts.**

```bash
npm init -y                 # Create package.json
npm install express         # Install dependency
npm install nodemon -D      # Install dev dependency
npm uninstall express       # Remove package
npm install                 # Install all dependencies
npm run dev                 # Run custom script
npm start                   # Run start script
```

---

## 11. What is middleware in web development, and why is it important?

**Answer:**  
Middleware is a function that runs between the request and the final response in a web application. In Express.js, middleware has access to the request object, response object, and the `next()` function.

Middleware is important because it allows us to perform common tasks before a request reaches the actual route handler. For example, middleware can parse JSON request bodies, log request details, verify JWT tokens, check user roles, validate input data, handle CORS, and manage errors.

The main advantage of middleware is code reusability. Instead of writing authentication logic inside every route, we can create one authentication middleware and apply it to protected routes. This keeps the code clean and maintainable.

Middleware can be application-level, route-level, built-in, third-party, or error-handling middleware. For example, `express.json()` is built-in middleware used to parse JSON request bodies.

In interviews, I would say: **Middleware acts like a pipeline in Express. Every request passes through middleware functions, and each middleware can process, modify, allow, or reject the request.**

```js
function authMiddleware(req, res, next) {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }

  next();
}

app.get("/profile", authMiddleware, (req, res) => {
  res.json({ message: "Profile data" });
});
```

---

## 12. What are the key features of Node.js?

**Answer:**  
Node.js has several important features that make it popular for backend development. The first feature is its **asynchronous and non-blocking I/O model**. This means Node.js does not wait for operations like database calls, file reads, or API calls to complete. It continues handling other tasks and processes the result when it is ready.

The second feature is the **event-driven architecture**. Node.js uses an event loop to handle asynchronous callbacks and events efficiently. This makes it suitable for real-time applications like chat apps, notification systems, and live dashboards.

Another important feature is that Node.js uses the **V8 JavaScript engine**, which makes JavaScript execution fast. Node.js also has a huge package ecosystem through NPM, so developers can easily use packages for routing, authentication, database access, validation, logging, and testing.

Node.js is also cross-platform, scalable, and commonly used for microservices and REST APIs. Since it uses JavaScript, the same language can be used on both frontend and backend.

In interviews, I would say: **Node.js is fast, asynchronous, event-driven, scalable, and has a strong package ecosystem, which makes it very useful for modern backend applications.**

---

## 13. What is the difference between CommonJS and ES Modules in Node.js?

**Answer:**  
CommonJS and ES Modules are two module systems used in Node.js to organize and share code between files.

CommonJS is the older and traditional module system in Node.js. It uses `require()` to import modules and `module.exports` or `exports` to export values. CommonJS loads modules synchronously, and it is still widely used in many Node.js projects.

ES Modules are the modern JavaScript standard for modules. They use `import` and `export` syntax. ES Modules are supported in browsers and modern Node.js. To use ES Modules in Node.js, we usually add `"type": "module"` in `package.json`, or use `.mjs` file extension.

One important difference is syntax. CommonJS uses dynamic imports easily because `require()` can be called conditionally, while ES Modules are more static and better for tree-shaking and modern tooling.

In interviews, I would say: **CommonJS is Node.js’s traditional module system using require and module.exports, while ES Modules are the modern JavaScript standard using import and export.**

```js
// CommonJS
const add = require("./math");
module.exports = add;
```

```js
// ES Module
import add from "./math.js";
export default add;
```

---

## 14. What is the purpose of the package.json file?

**Answer:**  
The `package.json` file is one of the most important files in a Node.js project. It stores metadata about the project and manages dependencies, scripts, version, project name, entry point, and configuration.

When we run `npm init`, a `package.json` file is created. It contains fields like `name`, `version`, `description`, `main`, `scripts`, `dependencies`, and `devDependencies`.

The `dependencies` section contains packages required for the application to run in production, such as Express, Mongoose, or jsonwebtoken. The `devDependencies` section contains packages needed only during development, such as nodemon, Jest, or ESLint.

The `scripts` section is also very useful. We can define custom commands like `npm start`, `npm run dev`, and `npm test`. This makes it easier for developers to run the project consistently.

In a team environment, `package.json` helps other developers install the same project dependencies by running `npm install`.

In interviews, I would say: **package.json acts like the configuration and dependency management file for a Node.js project.**

```json
{
  "name": "todo-api",
  "version": "1.0.0",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "express": "latest"
  }
}
```

---

## 15. What is the difference between require() and import?

**Answer:**  
`require()` and `import` are both used to bring code from one file or package into another file, but they belong to different module systems.

`require()` belongs to CommonJS, which is the traditional module system in Node.js. It loads modules synchronously and can be used conditionally inside functions or blocks. For example, we can write `const express = require("express")`.

`import` belongs to ES Modules, which is the standard JavaScript module system. It uses syntax like `import express from "express"`. ES Modules are more modern and are supported in browsers and newer Node.js versions.

Another difference is configuration. CommonJS works by default in many Node.js projects. To use ES Modules, we normally set `"type": "module"` in `package.json`, or use `.mjs` files.

In interviews, I would say: **require is used in CommonJS modules, while import is used in ES Modules. Both help reuse code, but import is the modern JavaScript standard.**

```js
// CommonJS
const express = require("express");
```

```js
// ES Module
import express from "express";
```

---

## 16. Why do we use Node.js authorization?

**Answer:**  
We use authorization in Node.js applications to control what actions a user can perform after they are authenticated. Authentication only confirms the user identity, but authorization decides whether that user has permission to access a specific resource or perform a specific operation.

For example, in a Todo application, a user should only access their own todos, not another user’s data. In an admin application, a normal user should not access admin routes like deleting users or viewing confidential reports. Authorization protects the application from unauthorized access and data leakage.

In Node.js, authorization is usually implemented using middleware. After verifying the JWT token, we get the user details from the token or database. Then we check roles or permissions like `admin`, `user`, or `manager`.

Authorization is important for security, data privacy, and proper business rule enforcement. Without authorization, any logged-in user may access sensitive APIs.

In interviews, I would say: **Node.js authorization is used to protect routes and resources by checking user roles and permissions before allowing access.**

```js
function authorizeAdmin(req, res, next) {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Forbidden" });
  }
  next();
}
```

---

## 17. How does a JWT (JSON Web Token) work for authentication?

**Answer:**  
JWT stands for JSON Web Token. It is commonly used for stateless authentication in web applications. When a user logs in with valid credentials, the server creates a JWT token and sends it back to the client.

A JWT usually contains three parts: header, payload, and signature. The header contains token type and algorithm. The payload contains user-related information such as user ID, email, or role. The signature is created using a secret key and is used to verify that the token was not changed.

After login, the client stores the token, usually in memory, local storage, or an HTTP-only cookie depending on the security requirement. For future protected API requests, the client sends the token in the `Authorization` header as `Bearer token`.

The server verifies the token using the secret key. If the token is valid, the server allows the request and identifies the user. If the token is missing, expired, or invalid, the server returns an unauthorized response.

In interviews, I would say: **JWT works by issuing a signed token after login and verifying that token on protected requests without storing session data on the server.**

```js
const jwt = require("jsonwebtoken");

const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
  expiresIn: "1h"
});

const decoded = jwt.verify(token, process.env.JWT_SECRET);
```

---

## 18. How does authentication work in web applications?

**Answer:**  
Authentication in web applications is the process of verifying a user’s identity. Usually, the user enters credentials like email and password. The frontend sends those credentials to the backend login API.

The backend checks whether the user exists in the database. If the user is found, the backend compares the entered password with the stored password. Passwords should never be stored as plain text. They are usually hashed using libraries like bcrypt. Bcrypt compares the plain password with the hashed password safely.

If the credentials are valid, the server creates a session or token. In modern REST APIs, JWT is commonly used. The token is sent back to the client. For future requests, the client sends this token to prove that the user is already authenticated.

The backend verifies the token before allowing access to protected APIs like profile, orders, or dashboard data. If the token is invalid or expired, the user must log in again.

In interviews, I would say: **authentication starts with verifying credentials, then issuing a session or token, and finally validating that token for protected routes.**

---

## 19. Explain HTTP methods (GET, POST, PUT, DELETE, etc.).

**Answer:**  
HTTP methods define what action the client wants to perform on a server resource. They are very important when building REST APIs in Node.js and Express.

`GET` is used to read or fetch data from the server. For example, `GET /users` can return all users. `POST` is used to create new data. For example, `POST /users` can create a new user.

`PUT` is used to update an entire resource. For example, if we update all fields of a todo, we can use `PUT /todos/:id`. `PATCH` is used for partial updates, where only selected fields are updated. `DELETE` is used to remove a resource from the server.

There are also methods like `HEAD`, `OPTIONS`, and others, but in most CRUD applications, we commonly use GET, POST, PUT, PATCH, and DELETE.

In interviews, I would say: **HTTP methods represent CRUD operations. GET reads data, POST creates data, PUT or PATCH updates data, and DELETE removes data.**

```js
app.get("/users", getUsers);
app.post("/users", createUser);
app.put("/users/:id", updateUser);
app.patch("/users/:id", partiallyUpdateUser);
app.delete("/users/:id", deleteUser);
```

---

## 20. What is the role of async and await in Node.js, and how are they used for asynchronous programming?

**Answer:**  
`async` and `await` are used to handle asynchronous operations in a clean and readable way. In Node.js, many operations are asynchronous, such as reading files, calling APIs, querying databases, and hashing passwords.

Before async/await, developers used callbacks and promises. Promises improved readability, but chaining many `.then()` blocks can still become difficult to manage. Async/await makes asynchronous code look almost like synchronous code.

When we mark a function as `async`, it always returns a promise. Inside that function, we can use `await` before a promise. JavaScript pauses the execution of that function until the promise is resolved or rejected, but it does not block the entire Node.js event loop.

We usually combine async/await with `try...catch` to handle errors. This makes API route handlers cleaner and easier to understand.

In interviews, I would say: **async and await help write asynchronous Node.js code in a readable way without blocking the event loop.**

```js
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
```

---

## 21. How do you store data for multiple users in NodeJS?

**Answer:**  
In a Node.js application, data for multiple users is usually stored in a database. We should not store important user data only in variables or memory because that data will be lost when the server restarts.

Common databases used with Node.js are MongoDB, MySQL, PostgreSQL, and SQLite. For multiple users, we create a user table or user collection. Each user has a unique ID. Other data, such as todos, orders, posts, or profile details, is connected to that user ID.

For example, in a Todo application, every todo document can have a `userId` field. When a logged-in user requests todos, the backend fetches only todos that belong to that user ID. This is both a data organization and security requirement.

Authentication also plays an important role. After verifying JWT, we get the user ID from the token and use that ID while creating or fetching data.

In interviews, I would say: **For multiple users, Node.js stores data in a database with proper user IDs and relationships, so each user’s data can be securely separated and retrieved.**

```js
const todo = await Todo.create({
  title: "Learn Node.js",
  userId: req.user.id
});

const todos = await Todo.find({ userId: req.user.id });
```

---

## 22. How can properties and methods be made available outside a module file in Node.js?

**Answer:**  
In Node.js, each file is treated as a separate module. Variables, functions, classes, or objects declared inside one file are not automatically available in another file. To make them available outside the module, we need to export them.

In CommonJS, we use `module.exports` or `exports`. For example, if we create a function in one file and want to use it in another file, we assign it to `module.exports`. Then we import it using `require()`.

In ES Modules, we use `export` and `import`. We can use named exports or default exports depending on the requirement.

This module system helps keep code organized. For example, in a Node.js project, we can separate routes, controllers, database configuration, middleware, and utility functions into different files and export them wherever needed.

In interviews, I would say: **We make properties and methods available outside a Node.js module by exporting them and importing them in another file.**

```js
// math.js
function add(a, b) {
  return a + b;
}

module.exports = { add };
```

```js
// app.js
const { add } = require("./math");
console.log(add(2, 3));
```

---

## 23. Difference between Node.js & Angular?

**Answer:**  
Node.js and Angular are both related to JavaScript development, but they are used for different purposes.

Node.js is a JavaScript runtime environment used to run JavaScript on the server side. It is mainly used for backend development, REST APIs, database operations, authentication, file handling, and server-side logic.

Angular is a frontend framework developed by Google. It is used to build client-side web applications, especially single-page applications. Angular helps create user interfaces using components, templates, services, routing, forms, and dependency injection.

The simplest difference is: **Node.js runs on the server, while Angular runs in the browser.** Node.js handles backend logic and database communication, while Angular handles frontend UI and user interaction.

For example, in a full-stack application, Angular can send an HTTP request to a Node.js API. Node.js receives the request, talks to the database, and sends data back to Angular.

In interviews, I would say: **Node.js is used for backend server-side development, whereas Angular is used for frontend application development. They can work together in a full-stack application.**

---

## 24. What is the difference between NPX and NPM?

**Answer:**  
NPM and NPX are both tools that come with Node.js, but they are used for different purposes.

NPM stands for Node Package Manager. It is used to install and manage packages in a project. For example, when we run `npm install express`, NPM downloads Express and adds it to our project dependencies.

NPX is used to execute packages directly without permanently installing them globally. It is very useful when we want to run a command-line package once or use the latest version of a tool. For example, `npx create-react-app my-app` runs the create-react-app package without requiring us to install it globally.

NPM is mainly for package installation and dependency management. NPX is mainly for package execution.

In interviews, I would say: **NPM installs and manages packages, while NPX runs packages directly, especially command-line tools, without needing a global installation.**

```bash
npm install express
npx create-react-app my-app
```

---

## 25. What packages have you used for authentication and authorization?

**Answer:**  
For authentication and authorization in Node.js, commonly used packages include **bcrypt**, **jsonwebtoken**, **passport**, **express-session**, **cookie-parser**, and validation libraries like **joi** or **express-validator**.

`bcrypt` is used to hash passwords before saving them in the database. This is important because plain-text passwords should never be stored. During login, bcrypt compares the entered password with the hashed password.

`jsonwebtoken` is used to create and verify JWT tokens. After successful login, the server generates a token containing user information like user ID or role. For protected routes, middleware verifies that token.

`passport.js` is another popular authentication library. It supports many authentication strategies such as local login, Google login, GitHub login, and OAuth-based authentication.

For authorization, I usually create custom middleware to check user roles or permissions. For example, only admin users can access admin routes.

In interviews, I would answer practically: **I have used bcrypt for password hashing, jsonwebtoken for JWT authentication, and middleware-based role checks for authorization.**

```js
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const hashedPassword = await bcrypt.hash(password, 10);
const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET);
```

---

## 26. How is data stored in a Todo application built using Node.js?

**Answer:**  
In a Todo application built using Node.js, data is usually stored in a database like MongoDB, MySQL, or PostgreSQL. The Node.js backend receives requests from the frontend and performs CRUD operations on the todo data.

A todo item usually contains fields like title, description, completed status, created date, updated date, and user ID. If the application supports multiple users, each todo should be linked to a specific user using `userId`. This ensures that one user cannot access another user’s todos.

For example, when a user creates a todo, the frontend sends a POST request to the backend. The backend validates the request, gets the user ID from the JWT token, and stores the todo in the database. When the user requests todos, the backend fetches only records that match that user ID.

This design makes the application secure, scalable, and easy to maintain.

In interviews, I would say: **Todo data is stored in a database, and each todo is connected to a user using a unique user ID. Node.js APIs handle create, read, update, and delete operations.**

```js
const todoSchema = {
  title: String,
  completed: Boolean,
  userId: String,
  createdAt: Date
};
```

---

## 27. How do you handle errors in NodeJS?

**Answer:**  
Error handling in Node.js is very important because backend applications deal with databases, external APIs, file systems, authentication, and user input. Errors can happen at any stage, so we need a proper strategy.

For synchronous code, we can use `try...catch`. For asynchronous code using promises or async/await, we also use `try...catch` inside async functions. In Express applications, we commonly use centralized error-handling middleware. This avoids repeating error response logic in every route.

We should send meaningful status codes to the client. For example, `400` for bad request, `401` for unauthorized, `403` for forbidden, `404` for not found, and `500` for internal server error.

We should not expose sensitive error details to users in production. Instead, we can log detailed errors using logging tools and send a safe message to the client.

In interviews, I would say: **I handle errors using try...catch, promise rejection handling, proper HTTP status codes, and centralized Express error middleware.**

```js
app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.statusCode || 500).json({
    message: err.message || "Internal Server Error"
  });
});
```

---

## 28. How do you create an API and connect to a database?

**Answer:**  
To create an API in Node.js, I usually use Express.js. First, I initialize a Node.js project using `npm init`, install Express, create a server file, define routes, and start the server. Then I connect the application to a database like MongoDB, MySQL, or PostgreSQL.

For MongoDB, we commonly use Mongoose. For SQL databases, we can use packages like `mysql2`, `pg`, Prisma, or Sequelize. Database credentials should be stored in environment variables using a `.env` file, not hardcoded in the code.

After connecting to the database, I create models or schemas, then write controllers to handle business logic. Routes call the controllers, controllers interact with the database, and then send responses back to the client.

For example, a Todo API may have endpoints for creating, fetching, updating, and deleting todos.

In interviews, I would say: **I create an API using Express routes and controllers, connect to the database using a database client or ORM, and keep configuration secure using environment variables.**

```js
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("Database connected"));

app.get("/api/todos", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});
```

---

## 29. What is the bcrypt function in database management systems (DBMS)?

**Answer:**  
Bcrypt is not exactly a DBMS function. It is a password-hashing library commonly used in backend applications before storing passwords in a database. Its main purpose is to protect user passwords.

When a user registers, we should never store the plain password in the database. Instead, we hash the password using bcrypt and store only the hashed value. Bcrypt also uses a concept called salt, which adds random data before hashing. This makes it difficult for attackers to use precomputed attacks like rainbow tables.

During login, we do not decrypt the password because hashing is one-way. Instead, bcrypt compares the entered password with the stored hash using `bcrypt.compare()`.

Bcrypt is intentionally slow compared to normal hashing algorithms. This is good for security because it makes brute-force attacks harder.

In interviews, I would say: **bcrypt is used to securely hash passwords before saving them in the database and to compare passwords during login without storing or exposing plain-text passwords.**

```js
const bcrypt = require("bcrypt");

const hashedPassword = await bcrypt.hash(password, 10);
const isMatch = await bcrypt.compare(loginPassword, hashedPassword);
```

---

## 30. How does a request come with a JWT token, and how is it verified?

**Answer:**  
After a user logs in successfully, the backend generates a JWT token and sends it to the client. For future protected API requests, the client sends that token along with the request, usually in the `Authorization` header.

The common format is `Authorization: Bearer token`. On the backend, authentication middleware reads this header, extracts the token, and verifies it using the same secret key that was used to sign it.

If the token is valid, the server decodes it and gets information such as user ID or role. Then the middleware attaches that user information to the request object, like `req.user`, and calls `next()` to continue to the protected route.

If the token is missing, invalid, expired, or tampered with, the server returns a `401 Unauthorized` response.

In interviews, I would say: **The client sends JWT in the Authorization header, and the server verifies it using the secret key before allowing access to protected routes.**

```js
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token missing" });
  }

  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  req.user = decoded;
  next();
}
```

---

## 31. How can you optimize performance in Node.js applications?

**Answer:**  
Performance optimization in Node.js can be done at different levels: code level, database level, API level, and infrastructure level.

At the code level, we should avoid blocking the event loop. CPU-heavy tasks should not run directly on the main thread. For heavy computation, we can use worker threads, background jobs, or separate services. We should also use async operations properly and avoid unnecessary synchronous file or crypto operations.

At the database level, we should use proper indexes, write efficient queries, limit returned fields, paginate large results, and avoid fetching unnecessary data. Many slow APIs are actually caused by poor database queries.

At the API level, we can use caching with Redis, compression, rate limiting, and response pagination. We can also reduce repeated external API calls by caching results.

At the infrastructure level, we can use clustering, load balancing, horizontal scaling, and monitoring tools.

In interviews, I would say: **I optimize Node.js performance by avoiding blocking code, improving database queries, using caching, handling large data with pagination, and scaling the application properly.**

---

## 32. What is the event loop in Node.js, and how does it enable non-blocking I/O operations?

**Answer:**  
The event loop is one of the core concepts of Node.js. It allows Node.js to handle asynchronous operations without blocking the main thread.

Node.js runs JavaScript code on a single main thread. When an asynchronous operation is started, such as reading a file, making a database call, or calling an API, Node.js does not wait for it to finish. Instead, the operation is delegated to the system or libuv thread pool, and Node.js continues executing other code.

When the asynchronous operation completes, its callback or promise resolution is placed in the appropriate queue. The event loop continuously checks the call stack and queues. When the call stack is empty, it pushes pending callbacks into the stack for execution.

This is how Node.js can handle many concurrent requests without creating a separate thread for every request.

In interviews, I would say: **The event loop is the mechanism that allows Node.js to perform non-blocking I/O by registering asynchronous operations and executing their callbacks only when the main call stack is free.**

---

## 33. How do you handle authentication if the key is not shared? What approach do you take?

**Answer:**  
If the key is not shared, the authentication approach depends on the system design. For JWT-based authentication, the server needs a secret key or private key to sign tokens and verify them. If services are distributed and the key is not shared, we need a secure way to verify identity without exposing sensitive secrets everywhere.

One approach is to use **asymmetric cryptography**. In this method, the authentication server signs the token using a private key, and other services verify the token using a public key. The public key can be safely shared because it cannot be used to sign new tokens.

Another approach is to use an identity provider like Auth0, Firebase Auth, Azure AD, Cognito, or OAuth/OpenID Connect. In this case, the application trusts the identity provider and verifies tokens using public keys published by that provider.

If it is an API-to-API communication, we can use OAuth client credentials flow, API keys, signed requests, or mutual TLS depending on security needs.

In interviews, I would say: **If the secret key cannot be shared, I prefer asymmetric JWT signing or a trusted identity provider, where services verify tokens using a public key instead of sharing the private signing key.**

---

## 34. What are Node modules, and what is their purpose?

**Answer:**  
Node modules are reusable pieces of code in a Node.js application. A module can contain functions, objects, classes, or configuration that can be exported from one file and imported into another file.

Modules help organize code and avoid writing everything in a single file. For example, we can have separate modules for database connection, routes, controllers, middleware, utility functions, and configuration.

Node.js has three types of modules. First, built-in modules like `fs`, `http`, `path`, and `crypto`. These come with Node.js. Second, local modules created by us inside the project. Third, third-party modules installed from NPM, such as Express, Mongoose, bcrypt, and jsonwebtoken.

The purpose of modules is code reusability, maintainability, separation of concerns, and better project structure.

In interviews, I would say: **Node modules are reusable units of code that help divide an application into smaller, maintainable, and reusable parts.**

```js
// Built-in module
const fs = require("fs");

// Third-party module
const express = require("express");

// Local module
const userRoutes = require("./routes/userRoutes");
```

---

## 35. How does Node.js architecture work?

**Answer:**  
Node.js architecture is based on an event-driven, non-blocking I/O model. The main parts of Node.js architecture include the V8 engine, event loop, call stack, callback queues, Node APIs, and libuv.

When a request comes to a Node.js server, JavaScript code runs on the main thread. If the request involves a non-blocking operation like database access, file reading, or network call, Node.js does not wait for the operation to complete. Instead, it delegates the operation to the operating system or libuv.

Libuv is a library that provides the event loop and thread pool. When the background operation completes, the callback is added to the queue. The event loop checks when the call stack is empty and then executes pending callbacks.

This architecture allows Node.js to handle many requests concurrently with fewer resources compared to a traditional thread-per-request model.

However, CPU-heavy tasks can block the main thread, so Node.js is best suited for I/O-heavy applications.

In interviews, I would say: **Node.js architecture uses a single main thread with an event loop and background workers to handle asynchronous operations efficiently.**

---

## 36. What are NodeJS Events?

**Answer:**  
Node.js events are actions or signals that occur in the application and can be listened to and handled using event listeners. Node.js follows an event-driven architecture, and events are a major part of how it works internally.

Node.js provides the `events` module, which includes the `EventEmitter` class. Using EventEmitter, we can create custom events, emit those events, and listen to them using event handlers.

For example, a server can emit events when a request is received, a file is read, a stream receives data, or an error occurs. Many built-in Node.js objects, such as streams and HTTP servers, use events internally.

Events are useful when we want to decouple logic. One part of the application can emit an event, and another part can listen and respond without both parts being tightly connected.

In interviews, I would say: **Node.js events are signals handled through an event-driven model, and EventEmitter is used to create and listen to custom events.**

```js
const EventEmitter = require("events");
const emitter = new EventEmitter();

emitter.on("userCreated", (user) => {
  console.log("Send welcome email to", user.email);
});

emitter.emit("userCreated", { email: "test@example.com" });
```

---

## 37. How does Node.js handle asynchronous operations internally?

**Answer:**  
Node.js handles asynchronous operations using the event loop, callback queues, promises, and libuv. When JavaScript code runs, it executes on the main thread. If Node.js finds an asynchronous operation like reading a file, database query, timer, or network request, it delegates that work instead of blocking the main thread.

Some operations are handled by the operating system directly, while others are handled by libuv’s thread pool. For example, file system operations and some crypto operations may use the thread pool.

Once the asynchronous operation is completed, its callback or promise result is placed into the appropriate queue. The event loop checks whether the call stack is empty and then moves the callback into the stack for execution.

Promises and async/await use the microtask queue, which generally has higher priority than normal callback queues.

This model allows Node.js to serve many users at the same time without creating a new thread for each request.

In interviews, I would say: **Node.js handles async operations by delegating work to system APIs or libuv, then using the event loop to execute callbacks or promise results when the main thread is free.**

---

## 38. What are some common security best practices in Node.js applications?

**Answer:**  
Security is very important in Node.js applications because backend APIs handle user data, authentication, payments, and database operations.

One best practice is to validate and sanitize user input to prevent injection attacks. We should never trust client-side data. Another important practice is password hashing using bcrypt instead of storing plain passwords.

For authentication, we should use secure JWT handling, short token expiry, refresh tokens if needed, and HTTP-only cookies for sensitive tokens. Authorization should be enforced using middleware so users can access only allowed resources.

We should store secrets like database URLs and JWT secrets in environment variables, not in source code. We should also use HTTPS in production, enable CORS carefully, use Helmet for secure HTTP headers, and apply rate limiting to prevent brute-force attacks.

Database queries should be protected from injection. Dependencies should be updated regularly because outdated packages may have vulnerabilities.

In interviews, I would say: **Node.js security includes input validation, password hashing, secure token handling, authorization checks, environment variables, HTTPS, rate limiting, and dependency updates.**

---

## 39. How are Node testing and sanity testing different?

**Answer:**  
Node testing usually refers to testing Node.js application code using testing frameworks and tools. It can include unit testing, integration testing, API testing, and end-to-end testing. For example, we may use Jest, Mocha, Chai, or Supertest to test functions, services, controllers, and API endpoints.

Sanity testing is different. Sanity testing is a quick check performed after a build, deployment, or bug fix to confirm that the main functionality is working as expected. It is not deep testing. It focuses only on whether the core flow is stable enough for further testing.

For example, in a Node.js API, Node testing may include detailed test cases for login validation, database errors, and token expiry. Sanity testing may simply check whether the server starts, login API works, database connection is successful, and important APIs return expected responses.

In interviews, I would say: **Node testing is a broader technical testing process for code and APIs, while sanity testing is a quick high-level check to confirm that the application is basically working after a change.**

---

## 40. What is process.nextTick in NodeJS?

**Answer:**  
`process.nextTick()` is a Node.js method used to schedule a callback function to execute after the current operation completes, but before the event loop continues to the next phase.

It is part of the microtask behavior in Node.js. When we call `process.nextTick()`, the callback is placed in the next tick queue. This queue is processed before promise microtasks and before timers like `setTimeout`.

It is useful when we want to delay the execution of a function until the current call stack is cleared, but still execute it as soon as possible. However, we should use it carefully. If we recursively call `process.nextTick()`, it can block the event loop because the next tick queue may keep running before other tasks get a chance.

In interviews, I would say: **process.nextTick schedules a callback to run immediately after the current execution completes and before the event loop moves to other phases.**

```js
console.log("Start");

process.nextTick(() => {
  console.log("Next tick callback");
});

console.log("End");

// Output:
// Start
// End
// Next tick callback
```

---

## 41. What is event-driven programming in NodeJS?

**Answer:**  
Event-driven programming is a programming style where the flow of the application is controlled by events. An event can be a user request, file read completion, database response, timer completion, stream data, or a custom application event.

Node.js is event-driven by design. Instead of waiting for one operation to finish, Node.js registers callbacks or listeners and continues executing other work. When the event occurs, the related callback is executed.

This model is very useful for I/O-heavy applications because many operations involve waiting, such as network requests, database calls, and file operations. Event-driven programming allows Node.js to handle many requests efficiently without blocking the main thread.

In Node.js, the `EventEmitter` class is used to implement custom event-driven behavior. Many built-in modules also use events internally, especially streams and HTTP servers.

In interviews, I would say: **Event-driven programming in Node.js means the application reacts to events using callbacks or listeners, which helps build scalable and non-blocking applications.**

```js
const EventEmitter = require("events");
const emitter = new EventEmitter();

emitter.on("orderPlaced", () => {
  console.log("Order placed event handled");
});

emitter.emit("orderPlaced");
```
