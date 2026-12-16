# JavaScript Interview Q&A — Notion Copy-Paste Version




## Q1. What is an event in JavaScript?

**Answer:**

In JavaScript, an **event** is an action or occurrence that happens in the browser or inside a web page, and JavaScript can listen to that action and respond to it. For example, when a user clicks a button, types in an input box, submits a form, scrolls the page, presses a key, or when the page finishes loading, these are all events.

In interviews, I would explain it like this: JavaScript makes web pages interactive, and events are the main way JavaScript reacts to user actions. We use methods like `addEventListener()` to attach an event handler to an element. The handler is a function that runs when the event happens.

For example, if we want to show a message when a button is clicked, we listen for the `click` event. Events are very important in DOM manipulation, form validation, UI interactions, and modern frontend frameworks like React also internally work around event handling concepts.

```js
const button = document.querySelector("button");

button.addEventListener("click", function () {
  
});
```

**Key Point:** An event is something that happens, and an event handler is the function that responds to it.


## Q2. Explain the difference between let, const, and var.

**Answer:**

`var`, `let`, and `const` are used to declare variables in JavaScript, but they behave differently in terms of scope, reassignment, redeclaration, and hoisting.

`var` is the older way of declaring variables. It is **function-scoped**, not block-scoped. That means if we declare `var` inside an `if` block, it is still accessible outside that block within the same function. `var` can also be redeclared and reassigned, which can sometimes create bugs.

`let` was introduced in ES6. It is **block-scoped**, meaning it is limited to the block where it is declared. It can be reassigned but cannot be redeclared in the same scope.

`const` is also block-scoped. It must be initialized at the time of declaration and cannot be reassigned. However, if `const` holds an object or array, the contents of that object or array can still be modified.

```js
var a = 10;
let b = 20;
const c = 30;

b = 25; // allowed
// c = 35; // not allowed
```

**Key Point:** Prefer `const` by default, use `let` when reassignment is needed, and avoid `var` in modern JavaScript.


## Q3. What is hoisting in JavaScript?

**Answer:**

Hoisting is JavaScript’s behavior of moving declarations to the top of their scope during the compilation phase, before the code actually executes. Because of hoisting, we can sometimes access variables or functions before they are written in the code, but the behavior depends on how they are declared.

Function declarations are fully hoisted, so we can call a function before its declaration. But variables declared with `var` are hoisted with an initial value of `undefined`. That means using a `var` variable before declaration does not throw an error, but it gives `undefined`.

Variables declared with `let` and `const` are also hoisted internally, but they are placed in the **Temporal Dead Zone** until their declaration line is executed. So accessing them before declaration causes a `ReferenceError`.

```js
sayHello(); // works

function sayHello() {
  
}

 // undefined
var x = 10;

//  // ReferenceError
let y = 20;
```

**Key Point:** Hoisting moves declarations, not actual assignments, and `let`/`const` are safer because they prevent accidental access before initialization.


## Q4. How do you declare a class in ES6?

**Answer:**

In ES6, we declare a class using the `class` keyword. A class is a blueprint for creating objects with properties and methods. Before ES6, JavaScript used constructor functions and prototypes to create reusable object structures. ES6 classes provide a cleaner and more readable syntax over the same prototype-based system.

A class usually contains a `constructor` method. The constructor runs automatically when we create a new object using the `new` keyword. Inside the constructor, we initialize object properties. We can also define methods directly inside the class body.

```js
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    
  }
}

const person1 = new Person("Anu", 25);
person1.greet();
```

In an interview, I would also mention that JavaScript classes are not exactly the same as classical classes in languages like Java. They are syntactic sugar over JavaScript’s prototype-based inheritance.

**Key Point:** ES6 classes improve readability, but internally JavaScript still uses prototypes.


## Q5. What is the purpose of the this keyword in JavaScript?

**Answer:**

The `this` keyword in JavaScript refers to the object that is currently executing the function. Its value is not fixed where the function is written; instead, it depends on **how the function is called**.

Inside an object method, `this` usually refers to the object before the dot. In a constructor function or class, `this` refers to the newly created object. In the global scope, `this` refers to the global object in non-strict mode, but in modules or strict mode it may be `undefined`. In arrow functions, `this` behaves differently because arrow functions do not have their own `this`; they take `this` from their surrounding lexical scope.

```js
const user = {
  name: "Anu",
  greet() {
    
  }
};

user.greet(); // Anu
```

The main purpose of `this` is to allow functions and methods to work with the object that owns or calls them. It is especially important in object-oriented programming, event handling, classes, and constructor functions.

**Key Point:** `this` depends on the call-site, not the place where the function is declared.


## Q6. How do you handle errors in JavaScript?

**Answer:**

In JavaScript, errors can be handled using `try...catch`, promise `.catch()`, and `async/await` with `try...catch`. Error handling is important because it prevents the application from crashing and allows us to show meaningful messages to users or handle failures gracefully.

For synchronous code, we usually use a `try...catch` block. The code that may throw an error is placed inside `try`, and the error is handled inside `catch`. We can also use `finally` to run cleanup code whether an error occurs or not.

```js
try {
  const result = JSON.parse('{"name":"Anu"}');
  
} catch (error) {
  
} finally {
  
}
```

For promises, we use `.catch()` to handle rejected promises. With `async/await`, we normally wrap the awaited code inside `try...catch`.

In real projects, good error handling means logging technical errors, showing user-friendly messages, handling network failures, validating input, and avoiding exposing sensitive system details.

**Key Point:** Error handling improves application stability and user experience.


## Q7. Explain the map method in JavaScript arrays.

**Answer:**

The `map()` method is an array method used to transform each element of an array and return a new array. It does not modify the original array. It takes a callback function, and that callback runs once for every element in the array. Whatever the callback returns becomes the value in the new array.

In interviews, I would say `map()` is mainly used when we want to convert data from one format to another. For example, converting an array of numbers into doubled values, extracting names from an array of objects, or rendering lists in frontend frameworks like React.

```js
const numbers = [1, 2, 3, 4];

const doubled = numbers.map(function (num) {
  return num * 2;
});

 // [2, 4, 6, 8]
```

A common mistake is using `map()` when we are not returning anything. If we only want to loop and perform side effects, `forEach()` is more suitable. If we want a transformed array, `map()` is the right choice.

**Key Point:** `map()` transforms every element and returns a new array of the same length.


## Q8. What does the filter method do in JavaScript?

**Answer:**

The `filter()` method is used to create a new array containing only the elements that satisfy a given condition. It does not modify the original array. The callback function passed to `filter()` should return either `true` or `false`. If it returns `true`, the element is included in the new array. If it returns `false`, the element is skipped.

For example, if we have an array of numbers and we want only even numbers, we can use `filter()`.

```js
const numbers = [1, 2, 3, 4, 5, 6];

const evenNumbers = numbers.filter(function (num) {
  return num % 2 === 0;
});

 // [2, 4, 6]
```

In real applications, `filter()` is commonly used for search results, filtering active users, removing invalid records, applying category filters, or displaying only selected data.

The difference between `map()` and `filter()` is important. `map()` transforms each element and usually returns the same number of items. `filter()` selects only matching elements, so the new array can be smaller.

**Key Point:** `filter()` is used when we want to keep only elements that match a condition.


## Q9. Describe the reduce method and provide an example.

**Answer:**

The `reduce()` method is used to reduce an array into a single value. That value can be a number, string, object, array, or any other data structure. It takes a callback function and an initial value. The callback receives an accumulator and the current element. The accumulator stores the result as the array is processed.

A simple example is calculating the total sum of numbers.

```js
const numbers = [10, 20, 30];

const total = numbers.reduce(function (accumulator, currentValue) {
  return accumulator + currentValue;
}, 0);

 // 60
```

Here, `0` is the initial value. First, accumulator is `0`, current value is `10`, and the result becomes `10`. Then it continues until all values are processed.

In real projects, `reduce()` is useful for calculating totals, grouping data, counting occurrences, flattening arrays, converting arrays into objects, and building summary reports.

Compared to `map()` and `filter()`, `reduce()` is more flexible but can be harder to read if overused. So I use it when the logic is clearly about accumulating or summarizing data.

**Key Point:** `reduce()` converts an array into one final accumulated result.


## Q10. What is the difference between synchronous and asynchronous JavaScript?

**Answer:**

Synchronous JavaScript means code executes line by line, one statement after another. Each line waits for the previous line to finish before running. This is simple and predictable, but if a task takes a long time, like fetching data from an API, it can block the rest of the code.

Asynchronous JavaScript allows long-running tasks to start and finish later without blocking the main thread. Examples include API calls, timers, file operations, and user events. JavaScript uses callbacks, promises, and `async/await` to handle asynchronous operations.

```js


setTimeout(() => {
  
}, 1000);


```

Output:

```js
Start
End
Async task completed
```

Even though `setTimeout` appears before `End`, it executes later because it is asynchronous.

In interviews, I would explain that JavaScript is single-threaded, but asynchronous behavior is possible because of the browser APIs, callback queue, microtask queue, and event loop.

**Key Point:** Synchronous code blocks execution, while asynchronous code allows time-consuming tasks to complete later without blocking the application.


## Q11. How do you create a promise in JavaScript?

**Answer:**

A promise in JavaScript represents a value that may be available now, in the future, or never. It is mainly used to handle asynchronous operations like API calls. A promise can be in one of three states: `pending`, `fulfilled`, or `rejected`.

We create a promise using the `Promise` constructor. It takes a function with two parameters: `resolve` and `reject`. If the operation is successful, we call `resolve()`. If something goes wrong, we call `reject()`.

```js
const myPromise = new Promise(function (resolve, reject) {
  const success = true;

  if (success) {
    resolve("Operation successful");
  } else {
    reject("Operation failed");
  }
});

myPromise
  .then(function (result) {
    
  })
  .catch(function (error) {
    
  });
```

Promises help avoid callback hell and make asynchronous code easier to manage. We can chain `.then()` for success handling, `.catch()` for error handling, and `.finally()` for cleanup.

In modern JavaScript, promises are often consumed using `async/await`, but internally `async/await` is still based on promises.

**Key Point:** A promise is an object that represents the eventual success or failure of an asynchronous operation.


## Q12. What is the purpose of the async and await keywords?

**Answer:**

The `async` and `await` keywords are used to write asynchronous JavaScript in a cleaner and more readable way. They make asynchronous code look similar to synchronous code, which improves readability and error handling.

When we declare a function with the `async` keyword, that function always returns a promise. Inside an async function, we can use `await` before a promise. The `await` keyword pauses the execution of that async function until the promise settles. It does not block the whole JavaScript engine; it only pauses that function’s execution.

```js
async function getUserData() {
  try {
    const response = await fetch("https://api.example.com/users");
    const data = await response.json();
    
  } catch (error) {
    
  }
}
```

Without `async/await`, we would use `.then()` and `.catch()`. That is also valid, but for multiple asynchronous steps, `async/await` is usually easier to read.

In interviews, I would also mention that `await` can only be used inside an async function, except in modern environments that support top-level await in modules.

**Key Point:** `async/await` is syntactic sugar over promises and helps write asynchronous code more cleanly.


## Q13. How do you use the spread syntax with arrays?

**Answer:**

The spread syntax is written using three dots `...`. With arrays, it is used to expand array elements into individual values. It is very useful for copying arrays, merging arrays, passing array values as function arguments, and adding new elements without mutating the original array.

```js
const numbers = [1, 2, 3];
const copy = [...numbers];

 // [1, 2, 3]
```

We can also merge arrays:

```js
const a = [1, 2];
const b = [3, 4];

const combined = [...a, ...b];
 // [1, 2, 3, 4]
```

In function calls, spread is useful when a function expects separate arguments but we have values inside an array.

```js
const values = [10, 20, 30];
 // 30
```

In frontend development, spread syntax is commonly used to update state immutably, especially in React.

One important point is that spreading an array creates a shallow copy, not a deep copy. Nested objects or arrays will still share references.

**Key Point:** Spread expands array elements and helps write clean immutable operations.


## Q14. How do you use the rest parameters in a function?

**Answer:**

Rest parameters are also written using three dots `...`, but their purpose is different from spread syntax. Rest parameters collect multiple arguments into a single array inside a function.

This is useful when we do not know how many arguments a function will receive. Instead of using the old `arguments` object, rest parameters give us a real array, so we can directly use array methods like `map()`, `filter()`, and `reduce()`.

```js
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

 // 60
```

Here, `numbers` becomes an array containing all arguments passed to the function.

Rest parameters must be the last parameter in the function definition because they collect all remaining arguments.

```js
function showDetails(name, ...skills) {
  
  
}

showDetails("Anu", "HTML", "CSS", "JavaScript");
```

In interviews, I would clearly differentiate spread and rest: spread expands values, while rest collects values.

**Key Point:** Rest parameters collect multiple function arguments into an array.


## Q15. What is destructuring in JavaScript?

**Answer:**

Destructuring is a JavaScript feature that allows us to unpack values from arrays or properties from objects into separate variables in a clean and readable way. It was introduced in ES6 and is widely used in modern JavaScript.

Without destructuring, we access array values using indexes or object values using property names repeatedly. With destructuring, we can extract only the values we need.

```js
const user = {
  name: "Anu",
  age: 25,
  role: "Developer"
};

const { name, role } = user;
 // Anu
 // Developer
```

Destructuring improves readability, especially when working with APIs, function parameters, React props, arrays, and objects.

It can be used with arrays, objects, nested structures, default values, aliases, and function arguments.

```js
const colors = ["red", "green", "blue"];
const [firstColor, secondColor] = colors;
```

In interviews, I would say destructuring is not only shorter syntax but also makes the intention clear: we are extracting specific values from a data structure.

**Key Point:** Destructuring helps unpack array values or object properties into variables cleanly.


## Q16. How do you destructure an array?

**Answer:**

Array destructuring is used to extract values from an array into variables based on their position. The order matters because array values are accessed by index.

```js
const fruits = ["apple", "banana", "mango"];

const [first, second, third] = fruits;

  // apple
 // banana
  // mango
```

We can also skip values by leaving empty spaces.

```js
const numbers = [10, 20, 30];
const [firstNumber, , thirdNumber] = numbers;

 // 10
 // 30
```

Array destructuring also supports default values. If the value is missing or `undefined`, the default value is used.

```js
const colors = ["red"];
const [primary, secondary = "blue"] = colors;

 // blue
```

It is also useful for swapping variables without using a temporary variable.

```js
let a = 1;
let b = 2;
[a, b] = [b, a];
```

**Key Point:** Array destructuring extracts values based on position, not property names.


## Q17. How do you destructure an object?

**Answer:**

Object destructuring extracts values from an object based on property names. Unlike array destructuring, the order does not matter. The variable name should match the property name unless we use an alias.

```js
const user = {
  name: "Anu",
  age: 25,
  city: "Hyderabad"
};

const { name, city } = user;

 // Anu
 // Hyderabad
```

We can rename variables using aliases.

```js
const { name: userName } = user;
 // Anu
```

We can also provide default values.

```js
const { country = "India" } = user;
 // India
```

Object destructuring is very common in function parameters, especially when a function receives a configuration object.

```js
function displayUser({ name, age }) {
  
}

displayUser(user);
```

In interviews, I would mention that object destructuring is heavily used in React for props, hooks, and API response handling.

**Key Point:** Object destructuring extracts values by property name and makes code shorter and clearer.


## Q18. Explain the trim method for strings in JavaScript.

**Answer:**

The `trim()` method is a string method in JavaScript used to remove whitespace from both the beginning and the end of a string. It does not remove spaces in the middle of the string, and it does not modify the original string because strings are immutable in JavaScript. Instead, it returns a new string.

```js
const name = "   Anu   ";
const cleanedName = name.trim();

 // "Anu"
```

This method is very useful in form handling. For example, when a user enters an email or username, they may accidentally add spaces before or after the value. If we do not trim the value, validation or comparison may fail.

```js
const email = "  test@example.com  ";

if (email.trim() === "test@example.com") {
  
}
```

There are also related methods: `trimStart()` removes whitespace from the beginning, and `trimEnd()` removes whitespace from the end.

**Key Point:** `trim()` cleans unwanted leading and trailing spaces, especially useful before validation and comparison.


## Q19. How do you convert a string to uppercase in JavaScript?

**Answer:**

To convert a string to uppercase in JavaScript, we use the `toUpperCase()` method. It returns a new string with all alphabetic characters converted to uppercase. It does not change the original string because strings in JavaScript are immutable.

```js
const message = "hello javascript";
const upperMessage = message.toUpperCase();

 // HELLO JAVASCRIPT
```

This method is commonly used when we need consistent formatting. For example, converting country codes, user input, labels, or search values into uppercase before comparing them.

```js
const countryCode = "in";
 // IN
```

In interviews, I would also mention the opposite method, `toLowerCase()`, which converts a string to lowercase.

A practical use case is case-insensitive comparison. Instead of directly comparing two strings, we convert both to the same case.

```js
const input = "JavaScript";

if (input.toLowerCase() === "javascript") {
  
}
```

**Key Point:** `toUpperCase()` is used for formatting and case-normalized comparison.


## Q20. How do you check if a string includes a certain substring in JavaScript?

**Answer:**

To check whether a string contains a specific substring, we use the `includes()` method. It returns `true` if the substring is found and `false` otherwise.

```js
const text = "I am learning JavaScript";

 // true
 // false
```

The `includes()` method is case-sensitive. That means `"javascript"` and `"JavaScript"` are treated differently.

```js
const sentence = "JavaScript is powerful";

 // false
```

For case-insensitive checking, we can convert both values to lowercase or uppercase.

```js
const sentence = "JavaScript is powerful";
const searchValue = "javascript";

 // true
```

In real projects, `includes()` is useful for search filters, validation, checking keywords, checking file names, and matching user input.

Before `includes()`, developers often used `indexOf() !== -1`, but `includes()` is more readable.

**Key Point:** `includes()` checks substring presence and returns a boolean value.


## Q21. Explain the event propagation mechanism in JavaScript.

**Answer:**

Event propagation describes how an event travels through the DOM tree when an event occurs. It has three phases: capturing phase, target phase, and bubbling phase.

In the **capturing phase**, the event starts from the root of the document and moves down toward the target element. In the **target phase**, the event reaches the actual element where the event occurred. In the **bubbling phase**, the event moves back up from the target element to its parent elements.

By default, most event listeners run during the bubbling phase.

```js
parent.addEventListener("click", () => {
  
});

child.addEventListener("click", () => {
  
});
```

If we click the child, the child handler runs first, then the parent handler runs because the event bubbles upward.

We can stop propagation using `event.stopPropagation()`.

```js
child.addEventListener("click", (event) => {
  event.stopPropagation();
  
});
```

Event propagation is very useful for event delegation, where we attach one listener to a parent and handle events from child elements.

**Key Point:** Events usually bubble from child to parent, and this behavior can be controlled.


## Q22. What is scope in JavaScript and how does it affect variable access?

**Answer:**

Scope in JavaScript defines where a variable can be accessed in the code. It controls the visibility and lifetime of variables. JavaScript has global scope, function scope, block scope, and lexical scope.

A variable declared outside any function or block has global scope and can be accessed almost anywhere. A variable declared inside a function has function scope and can only be accessed inside that function. Variables declared with `let` and `const` inside blocks like `if`, `for`, or `{}` have block scope.

```js
let globalName = "Anu";

function greet() {
  let message = "Hello";
   // accessible
   // accessible
}

//  // not accessible
```

Scope prevents naming conflicts and helps organize code safely. It also plays an important role in closures because inner functions can access variables from their outer lexical scope.

In interviews, I would mention that `var` is function-scoped, while `let` and `const` are block-scoped. This is one of the reasons modern JavaScript prefers `let` and `const`.

**Key Point:** Scope determines where variables are visible and accessible.


## Q23. Describe how this works in different contexts.

**Answer:**

The value of `this` in JavaScript depends on how a function is called. This is one of the most important concepts in JavaScript.

In the global context, `this` refers to the global object in non-strict browser code, which is `window`. In strict mode, `this` can be `undefined` inside a normal function.

Inside an object method, `this` refers to the object that calls the method.

```js
const user = {
  name: "Anu",
  showName() {
    
  }
};

user.showName(); // Anu
```

Inside a regular function, `this` depends on how the function is called. If it is called directly, it may point to the global object or be `undefined` in strict mode.

Inside a class or constructor function, `this` refers to the new object being created.

Arrow functions do not have their own `this`. They take `this` from their surrounding lexical scope.

```js
const obj = {
  name: "Anu",
  arrow: () => {
    
  }
};
```

Here, `this` does not refer to `obj` because arrow functions do not bind their own `this`.

**Key Point:** `this` is decided by the call context, except in arrow functions where it is lexical.


## Q24. How do prototypes work in JavaScript?

**Answer:**

Prototypes are the mechanism by which JavaScript objects inherit properties and methods from other objects. Every JavaScript object has an internal link to another object called its prototype. When we try to access a property or method on an object, JavaScript first checks the object itself. If it does not find it, it looks up the prototype chain.

```js
const person = {
  greet() {
    
  }
};

const user = Object.create(person);
user.name = "Anu";

user.greet(); // Hello
```

Here, `user` does not have its own `greet()` method, but it can access it from its prototype `person`.

Constructor functions and classes also use prototypes internally. Methods defined inside a class are placed on the class prototype, so all instances can share the same method instead of creating duplicate copies.

```js
function Person(name) {
  this.name = name;
}

Person.prototype.sayHi = function () {
  
};
```

**Key Point:** Prototypes allow objects to share methods and enable inheritance in JavaScript.


## Q25. What is the difference between classical inheritance and prototypal inheritance?

**Answer:**

Classical inheritance is the inheritance model used in languages like Java and C++. In classical inheritance, classes act as blueprints, and objects are created from those classes. A child class inherits properties and methods from a parent class.

Prototypal inheritance is JavaScript’s native inheritance model. In this model, objects inherit directly from other objects through prototypes. There is no strict need for classes internally. Even ES6 classes are mainly syntactic sugar over prototypes.

In classical inheritance, the relationship is usually class-to-class. In prototypal inheritance, the relationship is object-to-object.

```js
const parent = {
  greet() {
    
  }
};

const child = Object.create(parent);
child.greet();
```

In JavaScript, if a property is not found on the object, JavaScript searches its prototype chain. This is prototypal inheritance.

ES6 class syntax makes JavaScript look like classical inheritance, but internally methods are still stored on prototypes.

```js
class Animal {}
class Dog extends Animal {}
```

**Key Point:** JavaScript uses prototypal inheritance internally, even when we write class-based syntax.


## Q26. How do you handle errors with try...catch in JavaScript?

**Answer:**

`try...catch` is used to handle runtime errors in JavaScript. Code that might throw an error is placed inside the `try` block. If an error occurs, JavaScript immediately jumps to the `catch` block, where we can handle the error safely.

```js
try {
  const data = JSON.parse("invalid json");
  
} catch (error) {
  
}
```

Without `try...catch`, the error could stop the execution of the program. With proper error handling, we can show meaningful messages, log the error, or perform fallback operations.

We can also use `finally`, which runs whether an error occurs or not. This is useful for cleanup activities.

```js
try {
  
} catch (error) {
  
} finally {
  
}
```

In asynchronous code with `async/await`, `try...catch` is commonly used to handle rejected promises.

```js
async function fetchData() {
  try {
    const response = await fetch("/api/users");
  } catch (error) {
    
  }
}
```

**Key Point:** `try...catch` prevents application crashes by handling errors gracefully.


## Q27. What is a constructor function and how is it used?

**Answer:**

A constructor function is a regular JavaScript function used to create multiple objects with the same structure. Before ES6 classes, constructor functions were the common way to create object templates.

By convention, constructor function names start with a capital letter. We call them using the `new` keyword. When `new` is used, JavaScript creates a new empty object, sets `this` to that object, links it to the constructor’s prototype, and returns the object automatically.

```js
function Person(name, age) {
  this.name = name;
  this.age = age;
}

const person1 = new Person("Anu", 25);
const person2 = new Person("John", 30);

 // Anu
```

Methods should usually be added to the prototype so they are shared by all instances.

```js
Person.prototype.greet = function () {
  
};
```

This avoids creating a new copy of the method for every object.

In modern JavaScript, ES6 classes are preferred for readability, but constructor functions are still important to understand because classes internally use the same prototype-based concept.

**Key Point:** Constructor functions create reusable object structures using `new` and `this`.


## Q28. Explain the new keyword in JavaScript.

**Answer:**

The `new` keyword is used to create an instance of an object from a constructor function or class. When we use `new`, JavaScript performs a few steps automatically.

First, it creates a new empty object. Second, it sets the prototype of that object to the constructor function’s prototype. Third, it binds `this` inside the constructor to the newly created object. Fourth, it returns the object automatically unless the constructor explicitly returns another object.

```js
function User(name) {
  this.name = name;
}

const user1 = new User("Anu");
 // Anu
```

With ES6 classes, `new` is also required.

```js
class Person {
  constructor(name) {
    this.name = name;
  }
}

const person = new Person("Anu");
```

If we forget `new` while calling a constructor function, `this` may refer to the global object or be `undefined` in strict mode, which can cause bugs.

**Key Point:** `new` creates an object, connects it to a prototype, binds `this`, and returns the object.


## Q29. How do you create a subclass in ES6?

**Answer:**

In ES6, we create a subclass using the `extends` keyword. The subclass inherits properties and methods from the parent class. Inside the subclass constructor, we use `super()` to call the parent class constructor before using `this`.

```js
class Animal {
  constructor(name) {
    this.name = name;
  }

  eat() {
    
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name);
    this.breed = breed;
  }

  bark() {
    
  }
}

const dog = new Dog("Tommy", "Labrador");
dog.eat();
dog.bark();
```

Here, `Dog` is the subclass and `Animal` is the parent class. The `Dog` class can use methods from `Animal` and can also define its own methods.

The `super()` call is mandatory before accessing `this` in the subclass constructor because the parent class initialization must happen first.

**Key Point:** `extends` creates inheritance, and `super()` calls the parent constructor.


## Q30. What is a built-in constructor function? Give examples.

**Answer:**

Built-in constructor functions are constructor functions provided by JavaScript itself to create standard objects. Examples include `Object`, `Array`, `String`, `Number`, `Boolean`, `Date`, `RegExp`, `Map`, `Set`, `Promise`, and `Error`.

```js
const arr = new Array(1, 2, 3);
const date = new Date();
const error = new Error("Something went wrong");
```

However, for primitive values like strings, numbers, and booleans, we usually do not create them using constructors because it creates wrapper objects instead of primitive values.

```js
const name1 = "Anu"; // preferred
const name2 = new String("Anu"); // not preferred
```

Using literals is usually better for arrays, objects, strings, numbers, and booleans.

```js
const user = {};
const numbers = [];
```

Built-in constructors are still important because many JavaScript objects are created from them internally. For example, arrays inherit methods from `Array.prototype`, and dates inherit from `Date.prototype`.

**Key Point:** Built-in constructors create standard JavaScript object types, but literals are preferred for common simple values.


## Q31. Describe the use of the constructor property in a class.

**Answer:**

In a JavaScript class, the `constructor` is a special method used to initialize object properties when a new instance is created. It runs automatically when we create an object using the `new` keyword.

```js
class User {
  constructor(name, role) {
    this.name = name;
    this.role = role;
  }
}

const user1 = new User("Anu", "Developer");
 // Anu
```

The constructor is useful because it allows us to pass values at the time of object creation and assign them to the object. Each object can have its own property values while sharing methods through the class prototype.

A class can have only one constructor method. If we define more than one constructor, JavaScript will throw a syntax error.

In subclassing, the constructor can call the parent class constructor using `super()`.

```js
class Admin extends User {
  constructor(name, role, permissions) {
    super(name, role);
    this.permissions = permissions;
  }
}
```

**Key Point:** The constructor initializes object state when an instance is created.


## Q32. How do you use Promise.all and why is it useful?

**Answer:**

`Promise.all()` is used to run multiple promises in parallel and wait until all of them are fulfilled. It takes an array of promises and returns a new promise. If all promises resolve, it returns an array of results in the same order as the input promises. If any one promise rejects, `Promise.all()` rejects immediately.

```js
const usersPromise = fetch("/api/users");
const postsPromise = fetch("/api/posts");

Promise.all([usersPromise, postsPromise])
  .then(([usersResponse, postsResponse]) => {
    
  })
  .catch((error) => {
    
  });
```

Using `async/await`:

```js
async function loadData() {
  try {
    const [users, posts] = await Promise.all([
      fetch("/api/users"),
      fetch("/api/posts")
    ]);
  } catch (error) {
    
  }
}
```

It is useful when tasks are independent and can run at the same time. This improves performance compared to awaiting each task one by one.

**Key Point:** `Promise.all()` is best when multiple independent async operations should run in parallel.


## Q33. What is the purpose of the finally method in a promise chain?

**Answer:**

The `finally()` method in a promise chain is used to run code after a promise is settled, regardless of whether it was fulfilled or rejected. It is commonly used for cleanup actions.

For example, if we show a loading spinner while making an API call, we should hide the spinner whether the API succeeds or fails. That is a perfect use case for `finally()`.

```js
showLoader();

fetch("/api/users")
  .then((response) => response.json())
  .then((data) => {
    
  })
  .catch((error) => {
    
  })
  .finally(() => {
    hideLoader();
  });
```

The `finally()` callback does not receive the resolved value or rejected error directly. Its purpose is not to process data but to run common final logic.

In `async/await`, similar behavior is achieved using the `finally` block inside `try...catch...finally`.

```js
try {
  await fetchData();
} catch (error) {
  
} finally {
  
}
```

**Key Point:** `finally()` is used for cleanup logic that must run in both success and failure cases.


## Q34. What are the benefits of using async/await over traditional promises?

**Answer:**

`async/await` provides a cleaner and more readable way to work with promises. Traditional promises use `.then()` and `.catch()`, which are perfectly valid, but when multiple asynchronous operations are involved, promise chains can become harder to read.

With `async/await`, asynchronous code looks more like synchronous code. This makes it easier to understand the flow, especially when one operation depends on the result of another.

```js
async function getData() {
  try {
    const response = await fetch("/api/users");
    const data = await response.json();
    
  } catch (error) {
    
  }
}
```

Error handling is also clearer because we can use normal `try...catch`. Debugging becomes easier because the code flow is more linear.

Another benefit is maintainability. In real projects, code written with `async/await` is usually easier for teams to read and modify.

However, we should be careful not to accidentally make independent async tasks run sequentially. For parallel tasks, we should still use `Promise.all()` with `await`.

**Key Point:** `async/await` improves readability and error handling while still being based on promises.


## Q35. How do you clone an object in JavaScript?

**Answer:**

We can clone an object in JavaScript using the spread operator, `Object.assign()`, or structured cloning. The most common way for a shallow clone is using the spread operator.

```js
const user = {
  name: "Anu",
  age: 25
};

const clonedUser = { ...user };

```

We can also use `Object.assign()`.

```js
const clonedUser = Object.assign({}, user);
```

Both of these create a **shallow copy**. That means top-level properties are copied, but nested objects are still shared by reference.

```js
const original = {
  name: "Anu",
  address: {
    city: "Hyderabad"
  }
};

const copy = { ...original };
copy.address.city = "Bangalore";

 // Bangalore
```

Here, changing nested data in the copy affects the original because the nested object reference is shared.

For deep cloning, we can use `structuredClone()` in modern JavaScript.

```js
const deepCopy = structuredClone(original);
```

**Key Point:** Spread and `Object.assign()` create shallow copies, not deep copies.


## Q36. How do you deep copy an object in JavaScript?

**Answer:**

A deep copy means copying an object completely, including all nested objects and arrays, so the copied object does not share references with the original object.

In modern JavaScript, the recommended way for many cases is `structuredClone()`.

```js
const original = {
  name: "Anu",
  address: {
    city: "Hyderabad"
  }
};

const copy = structuredClone(original);
copy.address.city = "Bangalore";

 // Hyderabad
```

Another older method is using `JSON.stringify()` and `JSON.parse()`.

```js
const copy = JSON.parse(JSON.stringify(original));
```

But this approach has limitations. It does not properly handle functions, `undefined`, `Date`, `Map`, `Set`, circular references, and some special object types.

For complex real-world objects, libraries like Lodash provide `cloneDeep()`. But in modern browser and Node environments, `structuredClone()` is often a better built-in option.

In interviews, I would also explain the difference between shallow and deep copy. A shallow copy copies only the first level, while a deep copy recursively copies nested values.

**Key Point:** Use `structuredClone()` for deep copying when supported, and understand JSON cloning limitations.


## Q37. Explain how the reduce method can be used to flatten an array.

**Answer:**

The `reduce()` method can be used to flatten an array by accumulating all inner array elements into a single array. Flattening means converting a nested array into a simple one-dimensional array.

```js
const nestedArray = [[1, 2], [3, 4], [5, 6]];

const flatArray = nestedArray.reduce((accumulator, currentArray) => {
  return accumulator.concat(currentArray);
}, []);

 // [1, 2, 3, 4, 5, 6]
```

Here, the initial value is an empty array `[]`. On each iteration, the current inner array is concatenated with the accumulator. Finally, we get one flattened array.

We can also write it using spread syntax.

```js
const flatArray = nestedArray.reduce((acc, current) => [...acc, ...current], []);
```

In modern JavaScript, we can use the built-in `flat()` method.

```js
const flatArray = nestedArray.flat();
```

However, explaining flattening with `reduce()` is useful in interviews because it shows understanding of accumulation logic.

**Key Point:** `reduce()` can flatten arrays by accumulating inner array values into one final array.


## Q38. How do you bind a function to a specific this context?

**Answer:**

We can bind a function to a specific `this` context using the `bind()` method. The `bind()` method returns a new function where `this` is permanently set to the object we provide.

```js
const user = {
  name: "Anu"
};

function greet() {
  
}

const boundGreet = greet.bind(user);
boundGreet(); // Hello Anu
```

This is useful when we pass methods as callbacks and want to make sure `this` still points to the correct object.

```js
const person = {
  name: "Anu",
  sayName() {
    
  }
};

setTimeout(person.sayName.bind(person), 1000);
```

Without `bind()`, `this` may be lost when the method is passed as a callback.

JavaScript also provides `call()` and `apply()`. The difference is that `call()` and `apply()` invoke the function immediately, while `bind()` returns a new function that can be called later.

**Key Point:** `bind()` creates a new function with a fixed `this` value.


## Q39. Explain how the split method works in JavaScript.

**Answer:**

The `split()` method is used to divide a string into an array of substrings based on a separator. The separator can be a character, string, or regular expression. It does not modify the original string; it returns a new array.

```js
const sentence = "HTML CSS JavaScript";
const words = sentence.split(" ");

 // ["HTML", "CSS", "JavaScript"]
```

If we split by comma, it is useful for CSV-like values.

```js
const data = "apple,banana,mango";
const fruits = data.split(",");

 // ["apple", "banana", "mango"]
```

If we use an empty string as the separator, it splits the string into characters.

```js
const name = "Anu";
 // ["A", "n", "u"]
```

`split()` also supports a limit parameter to control how many pieces are returned.

```js
const result = "a-b-c-d".split("-", 2);
 // ["a", "b"]
```

**Key Point:** `split()` converts a string into an array based on a separator.


## Q40. How does the event loop work in JavaScript?

**Answer:**

The event loop is the mechanism that allows JavaScript to handle asynchronous operations even though JavaScript is single-threaded. JavaScript has a call stack where synchronous code is executed. Asynchronous tasks like timers, API calls, and promises are handled with the help of browser APIs or Node APIs.

When synchronous code runs, it goes onto the call stack. If an async task is encountered, it is sent to the environment to complete later. Once it is ready, its callback is placed in a queue. The event loop continuously checks whether the call stack is empty. If it is empty, it moves queued callbacks into the call stack for execution.

There are two important queues: the macrotask queue and the microtask queue. Promise callbacks go into the microtask queue, while `setTimeout` callbacks go into the macrotask queue. Microtasks usually run before macrotasks.

```js


setTimeout(() => 

Promise.resolve().then(() => 


```

Output:

```js
Start
End
Promise
Timeout
```

**Key Point:** The event loop coordinates the call stack and task queues to run asynchronous callbacks without blocking JavaScript.


## Q41. Explain the concept of closures and provide an example.

**Answer:**

A closure is created when an inner function remembers and accesses variables from its outer function, even after the outer function has finished executing. This happens because JavaScript functions carry their lexical scope with them.

```js
function outer() {
  let count = 0;

  return function inner() {
    count++;
    
  };
}

const counter = outer();
counter(); // 1
counter(); // 2
counter(); // 3
```

Here, `outer()` finishes execution, but the returned `inner()` function still remembers the `count` variable. That is closure.

Closures are very useful for data privacy, function factories, callbacks, event handlers, memoization, and maintaining state without using global variables.

In interviews, I would explain that closures are not something we manually create with a keyword. They happen naturally when a function accesses variables from its outer scope.

A practical example is creating private variables.

```js
function createCounter() {
  let count = 0;
  return {
    increment() {
      count++;
      return count;
    }
  };
}
```

**Key Point:** A closure allows a function to remember variables from its outer scope even after that outer function has returned.


## Q42. What is the Temporal Dead Zone (TDZ) in JavaScript?

**Answer:**

The Temporal Dead Zone, or TDZ, is the time between entering a scope and the actual declaration line of a `let` or `const` variable. During this period, the variable exists internally, but it cannot be accessed. If we try to access it before declaration, JavaScript throws a `ReferenceError`.

```js
//  // ReferenceError
let name = "Anu";
```

This happens because `let` and `const` are hoisted, but they are not initialized with `undefined` like `var`. They remain in the TDZ until execution reaches the declaration.

With `var`, the behavior is different.

```js
 // undefined
var age = 25;
```

TDZ helps catch bugs early because it prevents us from using variables before they are properly declared and initialized.

For `const`, this is even more important because `const` must be assigned a value at declaration time.

```js
const country = "India";
```

In interviews, I would say TDZ is one reason `let` and `const` are safer and more predictable than `var`.

**Key Point:** TDZ prevents access to `let` and `const` variables before their declaration line is executed.


## Q43. How do you implement a custom iterable in JavaScript?

**Answer:**

A custom iterable is an object that defines how it should be iterated using constructs like `for...of`. To make an object iterable, we implement the `Symbol.iterator` method. This method should return an iterator object. The iterator object must have a `next()` method that returns an object with `value` and `done` properties.

```js
const customRange = {
  start: 1,
  end: 3,

  [Symbol.iterator]() {
    let current = this.start;
    const end = this.end;

    return {
      next() {
        if (current <= end) {
          return { value: current++, done: false };
        }
        return { value: undefined, done: true };
      }
    };
  }
};

for (const number of customRange) {
  
}
```

Output:

```js
1
2
3
```

This is useful when we want custom objects to behave like arrays in iteration. Built-in iterable objects include arrays, strings, maps, and sets.

In modern JavaScript, we can also create iterables more easily using generator functions.

**Key Point:** An object becomes iterable when it implements `Symbol.iterator` and returns an iterator with a `next()` method.


## Q44. Explain how generators work in JavaScript.

**Answer:**

Generators are special functions that can pause and resume their execution. They are declared using `function*`, and they use the `yield` keyword to return values one at a time.

When we call a generator function, it does not execute immediately. Instead, it returns a generator object. We use the `next()` method to execute the function until the next `yield` statement.

```js
function* numberGenerator() {
  yield 1;
  yield 2;
  yield 3;
}

const gen = numberGenerator();

 // { value: 1, done: false }
 // { value: 2, done: false }
 // { value: 3, done: false }
 // { value: undefined, done: true }
```

Generators are iterable, so we can use them with `for...of`.

```js
for (const value of numberGenerator()) {
  
}
```

They are useful for lazy evaluation, custom iterators, generating sequences, and handling large data step by step instead of loading everything at once.

**Key Point:** Generators produce values on demand and can pause/resume execution using `yield`.


## Q45. How do you create and handle custom events in JavaScript?

**Answer:**

Custom events allow us to create our own events in JavaScript instead of only using built-in events like `click`, `submit`, or `keyup`. They are useful when different parts of an application need to communicate without being tightly connected.

We can create a custom event using the `CustomEvent` constructor. We can also pass extra data using the `detail` property.

```js
const userLoginEvent = new CustomEvent("userLogin", {
  detail: {
    username: "Anu"
  }
});
```

To handle the custom event, we use `addEventListener()` just like normal events.

```js
document.addEventListener("userLogin", function (event) {
  
});
```

To trigger the event, we use `dispatchEvent()`.

```js
document.dispatchEvent(userLoginEvent);
```

In real applications, custom events can be useful for component communication, notifications, analytics tracking, or separating business logic from UI logic.

In interviews, I would mention that custom events are especially helpful in vanilla JavaScript applications or web components.

**Key Point:** Custom events are created with `CustomEvent`, listened to with `addEventListener`, and triggered with `dispatchEvent`.


## Q46. Describe the module pattern and its benefits.

**Answer:**

The module pattern is a JavaScript design pattern used to organize code and create private variables and methods. Before ES6 modules, developers commonly used this pattern to avoid polluting the global scope and to protect internal implementation details.

It is usually implemented using an Immediately Invoked Function Expression, also called an IIFE. The function creates a private scope, and we return only the values or methods that should be public.

```js
const counterModule = (function () {
  let count = 0;

  function increment() {
    count++;
    return count;
  }

  return {
    increment
  };
})();

 // 1
 // 2
```

Here, `count` is private. It cannot be accessed directly from outside, but it can be modified through the public `increment()` method.

The benefits of the module pattern are encapsulation, cleaner code organization, reduced global variables, and better maintainability.

In modern JavaScript, ES6 modules using `import` and `export` are preferred, but understanding the module pattern is important because it teaches closures and encapsulation.

**Key Point:** The module pattern uses closures to create private data and expose only selected public methods.


## Q47. How do you manage memory leaks in JavaScript applications?

**Answer:**

A memory leak happens when memory that is no longer needed is not released because some references are still being held. In JavaScript, garbage collection automatically removes unused objects, but memory leaks can still happen if references remain accidentally.

Common causes include unused global variables, forgotten timers, event listeners that are not removed, closures holding large objects unnecessarily, detached DOM nodes, and caches that grow without limit.

To manage memory leaks, we should remove event listeners when they are no longer needed.

```js
function handleClick() {
  
}

button.addEventListener("click", handleClick);

// later
button.removeEventListener("click", handleClick);
```

We should also clear timers.

```js
const timerId = setInterval(() => {
  
}, 1000);

clearInterval(timerId);
```

In single-page applications, memory leaks often happen when components unmount but subscriptions, timers, or listeners continue running. So cleanup is important.

We can use browser developer tools, memory snapshots, and performance profiling to detect leaks.

**Key Point:** Memory leaks are prevented by removing unused references, cleaning listeners/timers, and avoiding uncontrolled caches.


## Q48. Explain the difference between shallow copy and deep copy.

**Answer:**

A shallow copy copies only the first level of an object or array. If the object contains nested objects or arrays, the nested references are shared between the original and the copied object.

```js
const original = {
  name: "Anu",
  address: {
    city: "Hyderabad"
  }
};

const shallowCopy = { ...original };
shallowCopy.address.city = "Bangalore";

 // Bangalore
```

Here, the nested `address` object is shared, so changing it in the copy affects the original.

A deep copy copies all levels, including nested objects and arrays. The copied object becomes fully independent.

```js
const deepCopy = structuredClone(original);
deepCopy.address.city = "Chennai";

 // Bangalore
```

Shallow copy is faster and enough when the object is simple or when nested changes are not needed. Deep copy is needed when we want complete independence between original and copied data.

In real applications, this matters a lot when managing state, especially in frontend frameworks where accidental mutation can cause bugs.

**Key Point:** Shallow copy shares nested references, while deep copy creates independent nested structures.


## Q49. How do you implement inheritance using ES6 classes?

**Answer:**

In ES6, inheritance is implemented using the `extends` keyword. A child class can inherit properties and methods from a parent class. The child class can also add its own properties and methods or override parent methods.

```js
class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }

  work() {
    
  }
}

class Developer extends Employee {
  constructor(name, salary, language) {
    super(name, salary);
    this.language = language;
  }

  code() {
    
  }
}

const dev = new Developer("Anu", 50000, "JavaScript");
dev.work();
dev.code();
```

Here, `Developer` inherits from `Employee`. The `super()` function calls the parent constructor and initializes parent properties.

We can also override methods.

```js
class Developer extends Employee {
  work() {
    
  }
}
```

Internally, ES6 classes still use prototypes.

**Key Point:** ES6 inheritance uses `extends` and `super()`, but internally it is still prototype-based.


## Q50. What are the differences between Object.create and class-based inheritance?

**Answer:**

`Object.create()` creates a new object and sets its prototype to the object we pass. It is a direct way to implement prototypal inheritance.

```js
const animal = {
  eat() {
    
  }
};

const dog = Object.create(animal);
dog.bark = function () {
  
};
```

Here, `dog` directly inherits from `animal`.

Class-based inheritance uses `class` and `extends`, which gives a cleaner and more familiar syntax, especially for developers coming from languages like Java.

```js
class Animal {
  eat() {
    
  }
}

class Dog extends Animal {
  bark() {
    
  }
}
```

The main difference is style and abstraction. `Object.create()` is more direct and object-based. Classes provide structured syntax with constructors, methods, inheritance, and `super()`.

Internally, both rely on prototypes. Classes do not change JavaScript’s inheritance model; they make it easier to write and understand.

**Key Point:** `Object.create()` directly links objects, while classes provide cleaner syntax over prototype-based inheritance.


## Q51. Explain the purpose and usage of the Reflect API in JavaScript.

**Answer:**

The `Reflect` API is a built-in JavaScript object that provides methods for performing common object operations in a more consistent and functional way. Many operations that we normally do using operators or object methods can also be done using `Reflect`.

For example, we can get, set, check, delete, and define properties using Reflect methods.

```js
const user = {
  name: "Anu"
};

 // Anu
Reflect.set(user, "age", 25);
 // 25
```

We can check whether a property exists.

```js
 // true
```

We can delete a property.

```js
Reflect.deleteProperty(user, "age");
```

One benefit of Reflect is that many methods return boolean values instead of throwing errors in some situations. This makes operations easier to handle programmatically.

Reflect is commonly used with Proxy. When creating proxy traps, Reflect helps forward default object behavior.

```js
const proxy = new Proxy(user, {
  get(target, property) {
    return Reflect.get(target, property);
  }
});
```

**Key Point:** Reflect provides a standard way to perform object operations and is especially useful with Proxy.


## Q52. Describe how to handle promises in a loop.

**Answer:**

Promises in a loop can be handled in two main ways: sequentially or in parallel. The correct approach depends on the requirement.

If each async operation depends on the previous one, we should run them sequentially using `for...of` with `await`.

```js
async function processUsers(users) {
  for (const user of users) {
    const result = await fetch(`/api/users/${user.id}`);
    
  }
}
```

This waits for each request to finish before starting the next one.

If the operations are independent, it is better to run them in parallel using `map()` and `Promise.all()`.

```js
async function processUsers(users) {
  const promises = users.map((user) => fetch(`/api/users/${user.id}`));
  const responses = await Promise.all(promises);
  
}
```

This is faster because all requests start at the same time.

A common mistake is using `forEach()` with `async/await`, because `forEach()` does not wait for promises properly.

```js
// Avoid this for awaited async operations
users.forEach(async (user) => {
  await fetch(`/api/users/${user.id}`);
});
```

**Key Point:** Use `for...of` for sequential async operations and `Promise.all()` for parallel operations.


## Q53. How do you optimize performance in a JavaScript application?

**Answer:**

JavaScript performance optimization involves improving loading speed, execution speed, memory usage, and UI responsiveness. First, I focus on reducing unnecessary work. This includes avoiding repeated DOM queries, minimizing DOM updates, debouncing frequent events like search or resize, and throttling scroll events.

```js
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}
```

Second, I optimize network and loading performance by using code splitting, lazy loading, caching, compression, and minimizing JavaScript bundle size.

Third, I avoid blocking the main thread. Heavy calculations can be moved to Web Workers, and long tasks can be broken into smaller chunks.

Fourth, I manage memory carefully by removing event listeners, clearing timers, avoiding memory leaks, and not storing unnecessary large objects.

Fifth, I use efficient data structures. For frequent lookup operations, `Map` or `Set` can be better than arrays.

In frontend frameworks, I avoid unnecessary re-renders, memoize expensive calculations, and keep state updates minimal.

**Key Point:** Performance optimization means reducing unnecessary work, improving loading, avoiding main-thread blocking, and managing memory properly.


## Q54. Explain the concept of currying in JavaScript.

**Answer:**

Currying is a functional programming technique where a function that takes multiple arguments is transformed into a sequence of functions, each taking one argument at a time.

Normal function:

```js
function add(a, b) {
  return a + b;
}

 // 5
```

Curried function:

```js
function curriedAdd(a) {
  return function (b) {
    return a + b;
  };
}

 // 5
```

Here, `curriedAdd(2)` returns another function that remembers the value of `a`. This works because of closures.

Currying is useful when we want to create reusable specialized functions.

```js
function multiply(a) {
  return function (b) {
    return a * b;
  };
}

const double = multiply(2);
 // 10
```

In real projects, currying is used in functional programming, reusable utility functions, event handlers, and libraries like Ramda or Redux-related patterns.

**Key Point:** Currying converts a multi-argument function into a chain of single-argument functions using closures.


## Q55. How do you use the includes method to check for the presence of an element in an array?

**Answer:**

The `includes()` method checks whether an array contains a specific element. It returns `true` if the element is present and `false` if it is not.

```js
const skills = ["HTML", "CSS", "JavaScript"];

 // true
 // false
```

It is very readable compared to older methods like `indexOf()`.

```js
skills.indexOf("JavaScript") !== -1;
```

`includes()` uses strict comparison-like behavior, so values should match closely.

```js
const numbers = [1, 2, 3];
 // false
```

This happens because number `2` and string `"2"` are different values.

We can also pass a second argument to specify the starting index.

```js
const values = [10, 20, 30, 20];
 // true
```

In real applications, `includes()` is useful for checking selected items, permissions, allowed values, validation lists, and search logic.

**Key Point:** `includes()` checks whether an array contains a value and returns a boolean.


## Q56. Describe how the Object.defineProperty method works.

**Answer:**

`Object.defineProperty()` is used to define a new property or modify an existing property on an object with detailed control over its behavior. It allows us to set property descriptors such as `value`, `writable`, `enumerable`, and `configurable`.

```js
const user = {};

Object.defineProperty(user, "name", {
  value: "Anu",
  writable: false,
  enumerable: true,
  configurable: false
});

 // Anu
```

If `writable` is `false`, the property value cannot be changed. If `enumerable` is `false`, it will not appear in loops like `for...in` or `Object.keys()`. If `configurable` is `false`, the property cannot be deleted or reconfigured.

```js
user.name = "John";
 // Anu in strict control behavior
```

We can also define getters and setters.

```js
const person = {};

Object.defineProperty(person, "fullName", {
  get() {
    return "Anu Developer";
  }
});


```

This method is useful when building libraries, frameworks, hidden properties, computed properties, or controlled object behavior.

**Key Point:** `Object.defineProperty()` gives fine-grained control over object properties.


## Q57. How do you implement a singleton pattern in JavaScript?

**Answer:**

The singleton pattern ensures that only one instance of an object or class is created and reused throughout the application. It is useful for shared services like configuration, logging, database connections, app state managers, or utility managers.

One simple way to create a singleton is using an object literal because an object literal naturally creates only one object.

```js
const appConfig = {
  apiUrl: "https://api.example.com",
  environment: "production"
};
```

For a class-based singleton, we can store the instance and return the same instance whenever the class is created again.

```js
class Singleton {
  constructor() {
    if (Singleton.instance) {
      return Singleton.instance;
    }

    this.createdAt = new Date();
    Singleton.instance = this;
  }
}

const obj1 = new Singleton();
const obj2 = new Singleton();

 // true
```

In modern JavaScript modules, singleton behavior is also common because modules are cached after the first import. So exporting one object from a module can act like a singleton.

```js
export const logger = {
  log(message) {
    
  }
};
```

**Key Point:** A singleton restricts object creation to one shared instance across the application.
