# Node.js Coding Interview Questions - Notion Clean Copy

## 1. Can you create an API call using Node.js?

**Interview Answer:**

Yes, in Node.js we can create API calls in two ways. If we are building a backend API, we usually use **Express.js** to define routes like `GET`, `POST`, `PUT`, and `DELETE`. If we want to call another external API from Node.js, we can use the built-in `fetch` method in newer Node versions or packages like `axios`.

In real-time projects, API calls are used to communicate between frontend and backend, or between backend and third-party services. For example, a React frontend may call a Node.js API to get user details from a database. The Node.js server receives the request, processes it, talks to the database if needed, and sends a JSON response.

**Example: Creating a simple API using Express**

```js
const express = require("express");

const app = express();
app.use(express.json());

app.get("/api/users", (req, res) => {
  res.json({
    success: true,
    message: "Users fetched successfully",
    data: [
      { id: 1, name: "Anu" },
      { id: 2, name: "John" }
    ]
  });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
```

**How I explain in interview:**

Here I created an Express server and defined one `GET` API endpoint called `/api/users`. When the client calls this API, the server returns user data in JSON format. In real applications, instead of hardcoded data, we fetch records from a database and send them as a response.

---

## 2. Write the code for CRUD operations in Node.js

**Interview Answer:**

CRUD means **Create, Read, Update, and Delete**. These are the basic operations used in almost every backend application. In Node.js, we can implement CRUD using Express routes. Usually, `POST` is used to create data, `GET` is used to read data, `PUT` or `PATCH` is used to update data, and `DELETE` is used to remove data.

In production applications, the data is stored in a database like MongoDB, MySQL, PostgreSQL, or SQL Server. For interview explanation, we can show CRUD using an in-memory array, and then explain that the same logic can be connected to a database.

**Example: Basic CRUD API using Express**

```js
const express = require("express");

const app = express();
app.use(express.json());

let todos = [
  { id: 1, title: "Learn Node.js", completed: false },
  { id: 2, title: "Practice APIs", completed: false }
];

// READ all todos
app.get("/todos", (req, res) => {
  res.json(todos);
});

// READ single todo
app.get("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find(item => item.id === id);

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  res.json(todo);
});

// CREATE todo
app.post("/todos", (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const newTodo = {
    id: todos.length + 1,
    title,
    completed: false
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// UPDATE todo
app.put("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find(item => item.id === id);

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  todo.title = req.body.title ?? todo.title;
  todo.completed = req.body.completed ?? todo.completed;

  res.json(todo);
});

// DELETE todo
app.delete("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  todos = todos.filter(item => item.id !== id);

  res.json({ message: "Todo deleted successfully" });
});

app.listen(3000, () => {
  console.log("CRUD API running on port 3000");
});
```

**How I explain in interview:**

This code creates a complete CRUD API for todos. I used route parameters to identify a specific record by ID and request body to receive input data from the client. I also added basic validations and proper status codes like `201` for creation and `404` when data is not found.

---

## 3. Create a simple HTTP server in Node.js

**Interview Answer:**

Node.js provides a built-in `http` module that allows us to create a server without using Express. This is useful to understand the core working of Node.js. Express is built on top of Node’s HTTP module, but for real projects we mostly use Express because it provides routing, middleware, and cleaner code.

A simple HTTP server listens to incoming requests, checks the request URL and method, and sends a response back to the client.

**Example: Simple HTTP server**

```js
const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to Node.js server");
  } else if (req.url === "/about" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("This is the About page");
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Page not found");
  }
});

server.listen(3000, () => {
  console.log("Server is running on port 3000");
});
```

**How I explain in interview:**

Here I used the built-in `http` module to create a server. The server checks the request URL and method, then sends different responses. This shows the basic request-response cycle in Node.js.

---

## 4. Write a Node.js function to read a file and print its contents

**Interview Answer:**

In Node.js, file operations are handled using the built-in `fs` module. We can read a file synchronously or asynchronously. In real-time applications, asynchronous file reading is preferred because it does not block the event loop.

For example, if one user is reading a large file, synchronous code can block other requests. But asynchronous code allows Node.js to continue handling other operations while the file is being read.

**Example: Reading a file asynchronously**

```js
const fs = require("fs");

function readFileContent(filePath) {
  fs.readFile(filePath, "utf8", (error, data) => {
    if (error) {
      console.error("Error reading file:", error.message);
      return;
    }

    console.log("File content:");
    console.log(data);
  });
}

readFileContent("sample.txt");
```

**Promise-based version:**

```js
const fs = require("fs/promises");

async function readFileContent(filePath) {
  try {
    const data = await fs.readFile(filePath, "utf8");
    console.log(data);
  } catch (error) {
    console.error("Error reading file:", error.message);
  }
}

readFileContent("sample.txt");
```

**How I explain in interview:**

I prefer the promise-based approach with `async/await` because it is cleaner and easier to handle errors using `try...catch`. The `fs/promises` module helps us work with files asynchronously.

---

## 5. How would you implement a search method using a REST API?

**Interview Answer:**

A search API is usually implemented using query parameters. For example, we can create an endpoint like `/products?search=mobile`. The backend receives the search keyword from `req.query`, filters the data, and returns matching records.

In real applications, this search is performed at the database level using SQL `LIKE`, full-text search, MongoDB regex, or search engines like Elasticsearch depending on the requirement.

**Example: Search API using Express**

```js
const express = require("express");

const app = express();

const products = [
  { id: 1, name: "iPhone", category: "mobile" },
  { id: 2, name: "Samsung Galaxy", category: "mobile" },
  { id: 3, name: "Dell Laptop", category: "laptop" }
];

app.get("/products", (req, res) => {
  const search = req.query.search?.toLowerCase();

  if (!search) {
    return res.json(products);
  }

  const result = products.filter(product =>
    product.name.toLowerCase().includes(search) ||
    product.category.toLowerCase().includes(search)
  );

  res.json(result);
});

app.listen(3000, () => {
  console.log("Search API running on port 3000");
});
```

**How I explain in interview:**

Here I used query parameters to accept the search value. If the search parameter is present, I filter the products based on name or category. In a database-based application, I would write a query with `WHERE name LIKE ?` or use full-text search for better performance.

---

## 6. Write a function validation that accepts two arguments, username and password, in Node.js

**Interview Answer:**

Validation is important before saving user data or allowing login. For username and password validation, we can check whether both fields are present, whether the username has enough characters, and whether the password follows security rules like minimum length, uppercase, lowercase, number, and special character.

In real projects, we can use libraries like `joi`, `zod`, or `express-validator`, but for interviews it is good to know how to write basic validation manually.

**Example: Username and password validation**

```js
function validateUser(username, password) {
  if (!username || !password) {
    return {
      isValid: false,
      message: "Username and password are required"
    };
  }

  if (username.length < 3) {
    return {
      isValid: false,
      message: "Username must be at least 3 characters long"
    };
  }

  if (password.length < 8) {
    return {
      isValid: false,
      message: "Password must be at least 8 characters long"
    };
  }

  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecialChar = /[@$!%*?&]/.test(password);

  if (!hasUppercase || !hasLowercase || !hasNumber || !hasSpecialChar) {
    return {
      isValid: false,
      message: "Password must contain uppercase, lowercase, number, and special character"
    };
  }

  return {
    isValid: true,
    message: "Validation successful"
  };
}

console.log(validateUser("anu", "Password@123"));
```

**How I explain in interview:**

This function validates username and password before processing them. It returns an object with `isValid` and `message`, which is useful in API responses. In production, I would use a validation library and also never store plain passwords.

---

## 7. Write the authentication code for a full-stack application using Node.js

**Interview Answer:**

Authentication is the process of verifying who the user is. In a full-stack application, the frontend sends login credentials to the backend. The backend verifies the user from the database, compares the password using `bcrypt`, and if the credentials are correct, it creates a JWT token. The frontend stores this token and sends it in the `Authorization` header for protected APIs.

The backend then verifies the JWT token using middleware before allowing access to protected routes.

**Example: Basic JWT authentication**

```js
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

const JWT_SECRET = "my_secret_key";

const users = [];

// Signup
app.post("/signup", async (req, res) => {
  const { username, password } = req.body;

  const existingUser = users.find(user => user.username === username);
  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    id: users.length + 1,
    username,
    password: hashedPassword
  };

  users.push(newUser);

  res.status(201).json({ message: "User registered successfully" });
});

// Login
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = users.find(user => user.username === username);
  if (!user) {
    return res.status(401).json({ message: "Invalid username or password" });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(401).json({ message: "Invalid username or password" });
  }

  const token = jwt.sign(
    { userId: user.id, username: user.username },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({ message: "Login successful", token });
});

// Authentication middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Token required" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
}

// Protected route
app.get("/profile", authenticateToken, (req, res) => {
  res.json({
    message: "Protected profile data",
    user: req.user
  });
});

app.listen(3000, () => {
  console.log("Auth server running on port 3000");
});
```

**How I explain in interview:**

This is a complete basic authentication flow. Passwords are hashed using `bcrypt`, JWT is generated during login, and protected routes are accessed only after token verification. In production, I would store users in a real database and keep the JWT secret in environment variables.

---

## 8. Can you demonstrate how to write a sign-up API using Node.js?

**Interview Answer:**

A sign-up API is used to register a new user. The main steps are validating the input, checking whether the user already exists, hashing the password, saving the user data, and returning a success response.

We should never store plain-text passwords in the database. We use `bcrypt` to hash passwords before saving them.

**Example: Sign-up API**

```js
const express = require("express");
const bcrypt = require("bcryptjs");

const app = express();
app.use(express.json());

const users = [];

app.post("/api/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email, and password are required"
      });
    }

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
      return res.status(409).json({
        message: "User already exists with this email"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      id: users.length + 1,
      name,
      email,
      password: hashedPassword
    };

    users.push(newUser);

    res.status(201).json({
      message: "User signed up successfully",
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email
      }
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong",
      error: error.message
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

**How I explain in interview:**

This API receives user details, validates required fields, checks duplicate email, hashes the password, and stores the new user. I also return the user details without exposing the password.

---

## 9. How do you create a RESTful API using Node.js?

**Interview Answer:**

A RESTful API follows REST principles where resources are represented using URLs and actions are represented using HTTP methods. For example, `/users` is a resource, `GET /users` fetches users, `POST /users` creates a user, `PUT /users/:id` updates a user, and `DELETE /users/:id` deletes a user.

In Node.js, we commonly use Express.js to create REST APIs because it provides easy routing, middleware support, and clean request-response handling.

**Example: RESTful API structure**

```js
const express = require("express");

const app = express();
app.use(express.json());

let users = [
  { id: 1, name: "Anu", email: "anu@example.com" }
];

app.get("/users", (req, res) => {
  res.json(users);
});

app.post("/users", (req, res) => {
  const { name, email } = req.body;

  const newUser = {
    id: users.length + 1,
    name,
    email
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find(user => user.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.name = req.body.name ?? user.name;
  user.email = req.body.email ?? user.email;

  res.json(user);
});

app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  users = users.filter(user => user.id !== id);

  res.json({ message: "User deleted successfully" });
});

app.listen(3000, () => {
  console.log("RESTful API running on port 3000");
});
```

**How I explain in interview:**

This API follows REST standards because it uses proper resources, HTTP methods, route parameters, JSON request body, and response status codes. In production, I would separate routes, controllers, services, and database models for better structure.

---

## 10. Can you write a POST API using promises?

**Interview Answer:**

Yes, a POST API can use promises when we are doing asynchronous operations like inserting data into a database, reading a file, or calling another API. Promises help us handle success and failure using `.then()` and `.catch()`.

Although nowadays `async/await` is more common, promises are still important because `async/await` is built on top of promises.

**Example: POST API using Promise**

```js
const express = require("express");

const app = express();
app.use(express.json());

let users = [];

function saveUser(userData) {
  return new Promise((resolve, reject) => {
    if (!userData.name || !userData.email) {
      reject("Name and email are required");
    }

    const newUser = {
      id: users.length + 1,
      name: userData.name,
      email: userData.email
    };

    users.push(newUser);
    resolve(newUser);
  });
}

app.post("/users", (req, res) => {
  saveUser(req.body)
    .then(user => {
      res.status(201).json({
        message: "User created successfully",
        data: user
      });
    })
    .catch(error => {
      res.status(400).json({
        message: error
      });
    });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

**How I explain in interview:**

Here `saveUser` returns a promise. If validation passes, the promise is resolved with the new user. If validation fails, it is rejected and handled in `.catch()`. This is useful when working with database operations that are asynchronous.

---

## 11. How do you fetch data from a SQL table using Node.js?

**Interview Answer:**

To fetch data from a SQL table using Node.js, we need a database driver or package. For MySQL we can use `mysql2`, for PostgreSQL we can use `pg`, and for SQL Server we can use `mssql`.

The basic steps are: create a database connection, write a SQL query, execute the query, handle errors, and return the result as JSON from the API.

**Example: Fetch data from MySQL table using mysql2**

```js
const express = require("express");
const mysql = require("mysql2/promise");

const app = express();

const dbConfig = {
  host: "localhost",
  user: "root",
  password: "password",
  database: "testdb"
};

app.get("/users", async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);

    const [rows] = await connection.execute(
      "SELECT id, name, email FROM users"
    );

    await connection.end();

    res.json({
      message: "Users fetched successfully",
      data: rows
    });
  } catch (error) {
    res.status(500).json({
      message: "Database error",
      error: error.message
    });
  }
});

app.listen(3000, () => {
  console.log("SQL API running on port 3000");
});
```

**How I explain in interview:**

In this example, I used `mysql2/promise` to connect Node.js with a MySQL database. I executed a SELECT query and returned the rows as a JSON response. In production, I would use connection pooling instead of creating a new connection for every request.

---

## 12. How would you implement a login/sign-up feature in a backend system using Node.js?

**Interview Answer:**

To implement login and sign-up in Node.js, I would create two APIs: one for registration and one for login. During sign-up, I validate the input, check if the user already exists, hash the password, and save the user. During login, I verify the email, compare the password using `bcrypt`, and generate a JWT token if credentials are valid.

For protected APIs, I create authentication middleware that verifies the token from the request header.

**Example: Login and sign-up backend**

```js
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

const JWT_SECRET = "replace_with_env_secret";

let users = [];

// Sign-up API
app.post("/signup", async (req, res) => {
  const { email, password } = req.body;

  const existingUser = users.find(user => user.email === email);

  if (existingUser) {
    return res.status(409).json({ message: "Email already registered" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    id: users.length + 1,
    email,
    password: hashedPassword
  };

  users.push(newUser);

  res.status(201).json({ message: "Signup successful" });
});

// Login API
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = users.find(user => user.email === email);

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { userId: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({
    message: "Login successful",
    token
  });
});

app.listen(3000, () => {
  console.log("Auth app running on port 3000");
});
```

**How I explain in interview:**

The sign-up API is responsible for creating the user securely, and the login API is responsible for verifying credentials and issuing a JWT token. Passwords are stored as hashes, not plain text. JWT helps maintain stateless authentication between frontend and backend.

---

## 13. How would you fetch data from a server in Node.js? Can you write an example code for this?

**Interview Answer:**

Fetching data from a server means making an HTTP request from Node.js to another API. In modern Node.js versions, we can use the built-in `fetch` function. In older versions or many real projects, developers use `axios` because it provides a clean API and good error handling.

This is useful when our backend depends on another service, for example payment gateway, weather API, authentication service, or third-party user API.

**Example: Fetch data using built-in fetch**

```js
async function fetchUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }

    const users = await response.json();

    console.log(users);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

fetchUsers();
```

**Example: Fetch data inside an Express API**

```js
const express = require("express");

const app = express();

app.get("/external-users", async (req, res) => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      return res.status(500).json({
        message: "Failed to fetch external data"
      });
    }

    const users = await response.json();

    res.json({
      message: "External users fetched successfully",
      data: users
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

**How I explain in interview:**

Here Node.js acts as a client and calls another server using `fetch`. I used `await` to wait for the response, converted the response into JSON, and handled errors using `try...catch`. In real-time applications, this pattern is common when integrating third-party APIs.

---

# Quick Interview Revision Points

## Important Packages

```bash
npm install express
npm install bcryptjs
npm install jsonwebtoken
npm install mysql2
npm install dotenv
npm install cors
```

## Basic Express Server Template

```js
const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is working");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

## Common HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 500 | Internal Server Error |

## Best Way to Explain Node.js APIs in Interview

When explaining Node.js API code, speak in this order:

1. First, I create an Express application.
2. Then I add middleware like `express.json()` to read JSON request body.
3. Then I define routes using HTTP methods like `GET`, `POST`, `PUT`, and `DELETE`.
4. Inside the route, I validate input.
5. Then I perform the business logic or database operation.
6. Finally, I return a proper JSON response with a proper status code.
7. For security, I hash passwords using bcrypt and use JWT for authentication.
8. For protected routes, I verify token using middleware.

