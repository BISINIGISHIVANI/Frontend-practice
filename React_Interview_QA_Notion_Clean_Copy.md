# React Interview Questions and Answers

## 1. What is React and why is it used?

**Answer:**
React is a JavaScript library used for building user interfaces, especially single-page applications where the UI changes dynamically without refreshing the whole page.

In an interview, I would explain React as a component-based UI library. Instead of building the complete page as one large block, React allows us to divide the UI into smaller reusable components like Header, Button, Card, Form, Navbar, and so on. Each component manages its own logic and UI, which makes the application easier to build, test, maintain, and reuse.

React is mainly used because it provides efficient UI updates using the virtual DOM. When data changes, React does not directly update the entire browser DOM. It first updates a lightweight copy called the virtual DOM, compares the changes, and updates only the required part of the actual DOM. This improves performance.

React is also widely used because it supports reusable components, unidirectional data flow, rich ecosystem, hooks, routing, state management libraries, and strong community support. In real projects, React helps developers build scalable, maintainable, and interactive web applications.

**Key points to say:**
- React is a JavaScript library for UI development.
- It is component-based.
- It uses virtual DOM for efficient updates.
- It is useful for building dynamic and scalable web apps.

---

## 2. Explain the difference between stateful and stateless components.

**Answer:**
In React, components can be classified as stateful and stateless based on whether they manage their own internal data or not.

A **stateful component** is a component that maintains and manages its own state. State means data that can change over time and affects what is displayed on the screen. For example, a counter component, login form, search box, dropdown, or todo list usually needs state because user actions change the UI.

A **stateless component** does not manage its own state. It mainly receives data through props and displays the UI based on that data. These components are also called presentational components because they focus more on rendering UI and less on business logic.

In modern React, both stateful and stateless components can be functional components. Earlier, state was mostly used in class components, but now we use hooks like `useState` and `useEffect` inside functional components.

For better application structure, we usually keep state in parent or container components and pass data to child components using props. This makes components reusable and easier to test.

**Example:**

```jsx
function Welcome(props) {
  return <h1>Hello, {props.name}</h1>;
}

function Counter() {
  const [count, setCount] = React.useState(0);

  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

Here, `Welcome` is stateless and `Counter` is stateful.

---

## 3. What is JSX in React?

**Answer:**
JSX stands for JavaScript XML. It is a syntax extension used in React that allows us to write HTML-like code inside JavaScript.

In React, we do not usually write separate HTML templates like traditional web development. Instead, we write UI structure directly inside JavaScript using JSX. JSX looks similar to HTML, but internally it gets converted into JavaScript function calls, mainly `React.createElement()`.

JSX makes React code more readable and easier to understand because the UI structure and related logic stay together in the same component. For example, instead of manually creating elements using JavaScript, we can write simple code like `<h1>Hello</h1>`.

One important point is that JSX is not exactly HTML. Some attributes are different. For example, we use `className` instead of `class`, and `htmlFor` instead of `for`. Also, JSX expressions must have one parent element, and JavaScript expressions can be written inside curly braces.

**Example:**

```jsx
const name = "Anu";
const element = <h1>Hello, {name}</h1>;
```

**Key point:**
JSX is not mandatory, but it is commonly used because it makes React code cleaner and easier to write.

---

## 4. How do you create a functional component in React?

**Answer:**
A functional component in React is a JavaScript function that returns JSX. It is the most common way to create components in modern React.

To create a functional component, we define a function with a proper name, usually starting with a capital letter, and return the UI from that function. React treats that function as a component. Functional components can receive data through props and can manage state using hooks like `useState`.

Earlier, functional components were mainly used for simple UI rendering, and class components were used for state and lifecycle methods. But after hooks were introduced, functional components became the preferred approach because they are simpler, cleaner, and easier to reuse.

**Example:**

```jsx
function Greeting() {
  return <h1>Welcome to React</h1>;
}

export default Greeting;
```

We can also create it using an arrow function:

```jsx
const Greeting = () => {
  return <h1>Welcome to React</h1>;
};

export default Greeting;
```

In interviews, I would say that functional components are lightweight, easy to read, and widely used in modern React applications.

---

## 5. What is the use of the render() method in React?

**Answer:**
The `render()` method is used in class components to return the JSX that should be displayed on the screen.

In React class components, every component must have a `render()` method. This method tells React what UI should be rendered for that component. Whenever the component state or props change, React calls the `render()` method again and updates the UI if required.

The `render()` method should be pure, which means it should not directly change state or perform side effects like API calls. Its main responsibility is to return JSX based on current props and state.

**Example:**

```jsx
class Welcome extends React.Component {
  render() {
    return <h1>Hello, {this.props.name}</h1>;
  }
}
```

In modern React, functional components are used more often, so we do not manually write the `render()` method. In a functional component, the function itself returns JSX.

**Interview point:**
The `render()` method is mainly associated with class components and is responsible for describing the UI.

---

## 6. Is JSX a necessity for React?

**Answer:**
No, JSX is not strictly necessary for React. React can be written without JSX by using `React.createElement()` directly.

JSX is only a syntax extension that makes writing React components easier and more readable. Behind the scenes, JSX is converted into JavaScript. For example, when we write `<h1>Hello</h1>`, tools like Babel convert it into `React.createElement('h1', null, 'Hello')`.

Without JSX, the code becomes more difficult to read, especially when the UI has nested elements. That is why most React developers prefer JSX in real projects.

**Without JSX:**

```jsx
const element = React.createElement("h1", null, "Hello React");
```

**With JSX:**

```jsx
const element = <h1>Hello React</h1>;
```

Both examples produce the same result, but JSX is cleaner.

So in an interview, I would say JSX is not mandatory, but it is highly recommended because it improves readability, developer productivity, and maintainability.

---

## 7. What is the purpose of the state in React?

**Answer:**
State in React is used to store data that belongs to a component and can change over time.

Whenever state changes, React automatically re-renders the component so that the UI reflects the latest data. This is one of the main reasons React is powerful for building dynamic applications.

For example, in a counter application, the count value changes when the user clicks a button. That count value should be stored in state. Similarly, form input values, login status, selected tab, search text, dropdown status, loading status, and API response data are common examples of state.

In functional components, we use the `useState` hook to create and update state.

**Example:**

```jsx
function Counter() {
  const [count, setCount] = React.useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

Here, `count` is the state variable and `setCount` is used to update it.

**Key point:**
State makes React components interactive and dynamic.

---

## 8. How do you update the state in a React component?

**Answer:**
In React, state should not be updated directly. We should always use the state updater function provided by React.

In functional components, we use the `useState` hook. It returns two values: the current state value and a function to update that state. When we call the updater function, React schedules a re-render and updates the UI with the new state.

**Example:**

```jsx
const [count, setCount] = React.useState(0);

setCount(count + 1);
```

When the new state depends on the previous state, it is better to use the functional update form:

```jsx
setCount(prevCount => prevCount + 1);
```

This is safer because React state updates can be asynchronous and batched for performance.

In class components, we use `this.setState()`:

```jsx
this.setState({ count: this.state.count + 1 });
```

**Important interview point:**
We should never mutate state directly like `state.count = 5` because React may not detect the change properly and the UI may not update as expected.

---

## 9. What are props in React?

**Answer:**
Props are short for properties. Props are used to pass data from one component to another, usually from parent component to child component.

Props allow components to become reusable and dynamic. Instead of hardcoding values inside a component, we pass values through props and use the same component with different data.

For example, if we have a `UserCard` component, we can pass different user names, roles, and images as props and reuse the same component many times.

Props are read-only, which means a child component should not modify the props it receives. If data needs to change, that data should be stored in state in the parent component, and the parent should pass updated props to the child.

**Example:**

```jsx
function Welcome(props) {
  return <h1>Hello, {props.name}</h1>;
}

function App() {
  return <Welcome name="Anu" />;
}
```

Here, `name` is a prop passed from `App` to `Welcome`.

**Key point:**
Props are used for component communication and reusability.

---

## 10. How do you pass props to a React component?

**Answer:**
Props are passed to a React component similar to HTML attributes. We add attributes to the component while using it, and React passes them as an object to the child component.

**Example:**

```jsx
function UserCard({ name, role }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{role}</p>
    </div>
  );
}

function App() {
  return <UserCard name="Anu" role="Frontend Developer" />;
}
```

In this example, `name` and `role` are props. The `UserCard` component receives them and displays them.

We can pass different types of values as props, such as strings, numbers, arrays, objects, booleans, functions, and even other components.

**Passing a function as prop:**

```jsx
function Button({ onClick }) {
  return <button onClick={onClick}>Click</button>;
}
```

In interviews, I would say props are passed from parent to child, they are read-only, and they help us build reusable components.

---

## 11. What is conditional rendering in React?

**Answer:**
Conditional rendering in React means displaying different UI based on a condition.

In normal JavaScript, we use conditions like `if`, `else`, ternary operator, or logical operators. Similarly in React, we can use JavaScript conditions to decide what should be rendered.

For example, if a user is logged in, we show the dashboard. If the user is not logged in, we show the login page. This is conditional rendering.

**Example using ternary operator:**

```jsx
function App({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn ? <h1>Welcome back</h1> : <h1>Please login</h1>}
    </div>
  );
}
```

**Example using logical AND:**

```jsx
{isAdmin && <button>Delete User</button>}
```

Conditional rendering is used in many real-time cases like showing loaders, error messages, empty states, user permissions, authentication screens, and dynamic UI sections.

**Key point:**
Conditional rendering makes React UI dynamic based on data, state, props, or user actions.

---

## 12. How do you handle events in React?

**Answer:**
Events in React are handled using event handler functions. React events are similar to HTML events, but the syntax is slightly different.

In HTML, we write event names in lowercase like `onclick`. In React, we use camelCase like `onClick`, `onChange`, `onSubmit`, and pass a function instead of a string.

**Example:**

```jsx
function Button() {
  const handleClick = () => {
    alert("Button clicked");
  };

  return <button onClick={handleClick}>Click Me</button>;
}
```

React uses a synthetic event system, which means React wraps native browser events and gives a consistent event API across browsers.

For form inputs, we commonly use `onChange`:

```jsx
<input onChange={(event) => console.log(event.target.value)} />
```

For forms, we use `onSubmit` and usually call `event.preventDefault()` to stop the browser from refreshing the page.

In interviews, I would say React event handling follows JavaScript function-based approach and is commonly used to update state, submit forms, trigger API calls, and respond to user interactions.

---

## 13. What are React fragments?

**Answer:**
React fragments allow us to group multiple elements without adding an extra DOM element.

In React, a component must return a single parent element. Earlier, developers used an extra `div` to wrap multiple elements. But sometimes adding unnecessary `div`s can make the HTML structure messy and affect styling or layout.

React fragments solve this problem. They allow us to return multiple elements together without creating an extra node in the DOM.

**Example:**

```jsx
function UserInfo() {
  return (
    <>
      <h1>Anu</h1>
      <p>Frontend Developer</p>
    </>
  );
}
```

The short syntax `<> </>` is commonly used for fragments.

We can also use the full syntax:

```jsx
<React.Fragment>
  <h1>Title</h1>
  <p>Description</p>
</React.Fragment>
```

The full syntax is useful when we need to provide a key while rendering lists.

**Key point:**
Fragments keep the DOM clean and avoid unnecessary wrapper elements.

---

## 14. How do you render a list of items in React?

**Answer:**
In React, we render lists using the JavaScript `map()` method.

The `map()` method loops through an array and returns JSX for each item. This is commonly used to display lists like users, products, todos, menu items, table rows, and cards.

**Example:**

```jsx
const fruits = ["Apple", "Banana", "Mango"];

function FruitList() {
  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  );
}
```

Each item in a list should have a unique `key` prop. The key helps React identify which items changed, were added, or removed.

In real applications, we should prefer stable unique IDs from data instead of using array index as key.

**Better example:**

```jsx
users.map(user => <UserCard key={user.id} user={user} />)
```

**Key point:**
Lists in React are rendered using `map()`, and each list item should have a unique key.

---

## 15. What is the purpose of keys in React?

**Answer:**
Keys in React are used to uniquely identify elements in a list.

When React renders a list, it needs to know which item has changed, which item has been added, and which item has been removed. Keys help React compare the previous list with the updated list efficiently.

Without keys, React may re-render more elements than necessary or may show incorrect UI behavior in dynamic lists. For example, if we add, delete, or reorder items, React uses keys to maintain the correct identity of each item.

**Example:**

```jsx
users.map(user => (
  <li key={user.id}>{user.name}</li>
));
```

Here, `user.id` is a good key because it is unique and stable.

Using array index as a key is not recommended when the list can change, because indexes can change when items are added or removed. It is acceptable only for static lists that do not change.

**Interview point:**
Keys do not get passed as props to the component. They are used internally by React for reconciliation.

---

## 16. How do you handle form inputs in React?

**Answer:**
Form inputs in React are usually handled using controlled components.

A controlled component means the input value is controlled by React state. Whenever the user types something, the `onChange` event updates the state, and the input value comes from that state.

**Example:**

```jsx
function LoginForm() {
  const [username, setUsername] = React.useState("");

  return (
    <input
      type="text"
      value={username}
      onChange={(event) => setUsername(event.target.value)}
    />
  );
}
```

Here, `username` stores the input value, and `setUsername` updates it.

For form submission, we use `onSubmit` on the form element and call `event.preventDefault()` to stop page reload.

```jsx
function handleSubmit(event) {
  event.preventDefault();
  console.log(username);
}
```

React forms are powerful because we can validate data, show error messages, enable or disable buttons, and submit data to APIs based on state.

**Key point:**
React form inputs are commonly handled with state and `onChange` events.

---

## 17. What is the difference between controlled and uncontrolled components?

**Answer:**
The difference between controlled and uncontrolled components is based on how form data is managed.

A **controlled component** is controlled by React state. The input value is stored in state, and any change updates the state using an `onChange` handler. This gives full control over the form data.

**Example:**

```jsx
<input value={name} onChange={(e) => setName(e.target.value)} />
```

An **uncontrolled component** stores its value in the DOM itself. Instead of using state for every change, we access the value using a ref when needed.

**Example:**

```jsx
const inputRef = React.useRef();

<input ref={inputRef} />
```

Controlled components are preferred in most React applications because they make validation, dynamic UI updates, and form submission easier.

Uncontrolled components can be useful for simple forms, file inputs, or when integrating with third-party libraries.

**Interview point:**
Controlled means React manages the value. Uncontrolled means the DOM manages the value.

---

## 18. What is CSS-in-JS?

**Answer:**
CSS-in-JS is a styling approach where we write CSS styles directly inside JavaScript files.

In traditional web development, CSS is written in separate `.css` files. But in CSS-in-JS, styles are connected closely with components. This means each component can have its own styles written along with its logic.

Popular CSS-in-JS libraries include `styled-components` and `Emotion`.

**Example using styled-components:**

```jsx
const Button = styled.button`
  background-color: blue;
  color: white;
  padding: 10px;
`;
```

CSS-in-JS is useful because it supports scoped styles, dynamic styling based on props, theme support, and avoids global CSS conflicts.

For example, we can change button color based on props:

```jsx
const Button = styled.button`
  background-color: ${(props) => props.primary ? "blue" : "gray"};
`;
```

**Key point:**
CSS-in-JS allows component-level styling using JavaScript and is helpful in large React applications.

---

## 19. How do you style components using styled-components?

**Answer:**
`styled-components` is a CSS-in-JS library used to style React components by writing actual CSS inside JavaScript.

First, we install the package and import `styled`. Then we create styled elements like `styled.button`, `styled.div`, or `styled.h1`. These styled elements behave like React components.

**Example:**

```jsx
import styled from "styled-components";

const Button = styled.button`
  background-color: blue;
  color: white;
  padding: 10px 16px;
  border: none;
  border-radius: 6px;
`;

function App() {
  return <Button>Click Me</Button>;
}
```

One of the biggest advantages of styled-components is dynamic styling using props.

```jsx
const Button = styled.button`
  background-color: ${(props) => props.primary ? "blue" : "gray"};
`;
```

It also supports theming using `ThemeProvider`, global styles, reusable styles, and scoped CSS.

**Interview point:**
Styled-components improves maintainability by keeping styles close to components and preventing class name conflicts.

---

## 20. What is the purpose of React Router?

**Answer:**
React Router is a library used to handle routing in React applications.

React applications are often single-page applications, which means the browser does not reload the full page when the user navigates. React Router helps us show different components for different URLs without refreshing the page.

For example, when the user visits `/home`, we show the Home component. When the user visits `/about`, we show the About component. This creates a multi-page feel inside a single-page application.

**Example:**

```jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
```

React Router also supports dynamic routes, nested routes, protected routes, navigation, query parameters, and route parameters.

**Key point:**
React Router is used to manage navigation and URL-based rendering in React applications.

---

## 21. Explain the lifecycle methods in React.

**Answer:**
Lifecycle methods are special methods in class components that run at different stages of a component's life.

A React component mainly goes through three phases: mounting, updating, and unmounting.

**Mounting** means the component is created and added to the DOM. The commonly used method here is `componentDidMount()`. It is used for API calls, subscriptions, or initial setup.

**Updating** happens when props or state change. The method `componentDidUpdate()` runs after the component updates. It is useful when we need to perform an action after data changes.

**Unmounting** means the component is removed from the DOM. The method `componentWillUnmount()` is used for cleanup, like clearing timers, canceling API requests, or removing event listeners.

**Example:**

```jsx
class App extends React.Component {
  componentDidMount() {
    console.log("Component mounted");
  }

  componentDidUpdate() {
    console.log("Component updated");
  }

  componentWillUnmount() {
    console.log("Component removed");
  }

  render() {
    return <h1>Hello</h1>;
  }
}
```

In functional components, we use the `useEffect` hook to handle lifecycle behavior.

---

## 22. How do you implement conditional rendering in React?

**Answer:**
Conditional rendering in React can be implemented using normal JavaScript conditional logic.

The most common ways are `if/else`, ternary operator, logical AND operator, and early return.

**Using if/else:**

```jsx
function Greeting({ isLoggedIn }) {
  if (isLoggedIn) {
    return <h1>Welcome</h1>;
  }

  return <h1>Please login</h1>;
}
```

**Using ternary operator:**

```jsx
{isLoggedIn ? <Dashboard /> : <Login />}
```

**Using logical AND:**

```jsx
{hasError && <p>Error occurred</p>}
```

In real applications, conditional rendering is used to show loading indicators, error messages, authentication screens, role-based content, empty states, and dynamic components.

**Interview point:**
Conditional rendering is powerful because React UI is just JavaScript-driven output. So we can use JavaScript conditions to decide what should appear on the screen.

---

## 23. What are higher-order components (HOCs) in React?

**Answer:**
A higher-order component, or HOC, is a function that takes a component as input and returns a new enhanced component.

HOCs are used to reuse component logic. Instead of repeating the same logic in multiple components, we can create one HOC and wrap different components with it.

**Basic syntax:**

```jsx
const EnhancedComponent = higherOrderComponent(OriginalComponent);
```

For example, we may use an HOC for authentication, logging, permissions, loading states, or data fetching.

**Example:**

```jsx
function withAuth(Component) {
  return function ProtectedComponent(props) {
    const isLoggedIn = true;

    if (!isLoggedIn) {
      return <p>Please login</p>;
    }

    return <Component {...props} />;
  };
}
```

In modern React, custom hooks are often preferred over HOCs for sharing logic because hooks are simpler and easier to compose. But HOCs are still important because many older React codebases and libraries use them.

**Key point:**
HOC is a pattern for reusing logic by wrapping components.

---

## 24. How do you use the useState hook in functional components?

**Answer:**
The `useState` hook is used to add state to functional components.

It returns two values: the current state value and a function to update that value. We pass the initial value inside `useState()`.

**Example:**

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}
```

Here, `count` is the state variable, and `setCount` updates it.

When the new state depends on the previous state, we should use the callback form:

```jsx
setCount(prevCount => prevCount + 1);
```

This is safer when React batches multiple state updates.

`useState` can store strings, numbers, booleans, arrays, objects, or null values.

**Key point:**
`useState` makes functional components interactive by allowing them to remember and update data.

---

## 25. What is the purpose of the useEffect hook?

**Answer:**
The `useEffect` hook is used to handle side effects in functional components.

A side effect means any operation that happens outside the normal rendering process. Examples include API calls, subscriptions, timers, event listeners, updating document title, and local storage operations.

**Basic example:**

```jsx
useEffect(() => {
  document.title = "React App";
}, []);
```

The second argument is the dependency array. It controls when the effect runs.

If we pass an empty array `[]`, the effect runs only once after the first render, similar to `componentDidMount`.

```jsx
useEffect(() => {
  fetchUsers();
}, []);
```

If we pass a dependency, the effect runs whenever that dependency changes.

```jsx
useEffect(() => {
  console.log(searchText);
}, [searchText]);
```

We can also return a cleanup function to remove listeners or clear timers.

```jsx
useEffect(() => {
  const timer = setInterval(() => console.log("Running"), 1000);

  return () => clearInterval(timer);
}, []);
```

**Key point:**
`useEffect` is used to manage side effects and lifecycle-like behavior in functional components.

---

## 26. How do you handle form submission in React?

**Answer:**
Form submission in React is handled using the `onSubmit` event on the form element.

By default, HTML forms refresh the page when submitted. In React applications, we usually want to avoid page reload because React manages the UI dynamically. So we call `event.preventDefault()` inside the submit handler.

**Example:**

```jsx
function LoginForm() {
  const [email, setEmail] = React.useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Email:", email);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  );
}
```

In real applications, form submission may include validation, API calls, loading state, error handling, and success messages.

For large forms, libraries like Formik, React Hook Form, or Yup are often used.

**Interview point:**
React form submission is controlled using `onSubmit`, state, and `preventDefault()`.

---

## 27. What are React portals and how are they used?

**Answer:**
React portals allow us to render a component outside its normal parent DOM hierarchy.

Normally, React components are rendered inside their parent component. But sometimes, we need to render UI elements at a different place in the DOM. Common examples are modals, tooltips, dropdowns, notifications, and popups.

Portals are useful because they help avoid styling and overflow issues. For example, a modal inside a deeply nested div may be affected by parent styles like `overflow: hidden`. Using a portal, we can render the modal directly inside a separate DOM node like `#modal-root`.

**Example:**

```jsx
import ReactDOM from "react-dom";

function Modal({ children }) {
  return ReactDOM.createPortal(
    <div className="modal">{children}</div>,
    document.getElementById("modal-root")
  );
}
```

Even though the portal is rendered outside the parent DOM structure, it still behaves like a normal React child in terms of props and event bubbling.

**Key point:**
Portals are used when we want to render UI outside the normal DOM tree.

---

## 28. How do you use the Context API in React?

**Answer:**
The Context API is used to share data across multiple components without passing props manually at every level.

In React, passing props from parent to deeply nested child components is called prop drilling. When many components need the same data, prop drilling becomes difficult to maintain. Context API solves this problem.

Common use cases are theme, logged-in user data, language settings, authentication status, and global app settings.

**Steps:**
1. Create context.
2. Wrap components with provider.
3. Consume context using `useContext`.

**Example:**

```jsx
const UserContext = React.createContext();

function App() {
  return (
    <UserContext.Provider value={{ name: "Anu" }}>
      <Profile />
    </UserContext.Provider>
  );
}

function Profile() {
  const user = React.useContext(UserContext);
  return <h1>{user.name}</h1>;
}
```

**Interview point:**
Context API is useful for global data, but we should not use it for every small state. Local state should remain local when possible.

---

## 29. What is the difference between componentDidMount and componentDidUpdate?

**Answer:**
`componentDidMount` and `componentDidUpdate` are lifecycle methods used in React class components.

`componentDidMount()` runs only once after the component is first added to the DOM. It is commonly used for initial API calls, subscriptions, timers, or setup operations.

`componentDidUpdate()` runs after the component updates due to a change in state or props. It is used when we need to perform some action after data changes.

**Example:**

```jsx
componentDidMount() {
  console.log("Component mounted");
}

componentDidUpdate(prevProps, prevState) {
  console.log("Component updated");
}
```

A very important point is that we must be careful when updating state inside `componentDidUpdate`. If we update state without a condition, it can create an infinite loop.

```jsx
componentDidUpdate(prevProps) {
  if (prevProps.userId !== this.props.userId) {
    this.fetchUser();
  }
}
```

In functional components, we use `useEffect` to achieve both behaviors.

**Key difference:**
`componentDidMount` runs after first render. `componentDidUpdate` runs after updates.

---

## 30. How do you pass a function as a prop in React?

**Answer:**
In React, functions can be passed as props from parent components to child components.

This is commonly used when a child component needs to communicate with its parent. The parent defines a function, passes it to the child as a prop, and the child calls that function when an event happens.

**Example:**

```jsx
function Parent() {
  const handleMessage = () => {
    alert("Message from child");
  };

  return <Child onSendMessage={handleMessage} />;
}

function Child({ onSendMessage }) {
  return <button onClick={onSendMessage}>Send</button>;
}
```

Here, `handleMessage` is defined in the parent and passed to the child as `onSendMessage`.

This pattern is very useful for child-to-parent communication, form actions, button clicks, deleting items, updating lists, and handling events.

**Interview point:**
React data flows from parent to child through props, but child components can trigger parent logic by calling functions passed as props.

---

## 31. What is Emotion in the context of CSS-in-JS?

**Answer:**
Emotion is a popular CSS-in-JS library used for styling React applications.

It allows developers to write CSS styles inside JavaScript. Emotion supports both styled component syntax and the `css` prop approach. It is similar to styled-components but also provides flexible APIs for performance and composition.

**Example using styled:**

```jsx
import styled from "@emotion/styled";

const Button = styled.button`
  padding: 10px;
  background-color: blue;
  color: white;
`;
```

**Example using css:**

```jsx
import { css } from "@emotion/react";

const style = css`
  color: red;
  font-size: 20px;
`;
```

Emotion is useful because it supports scoped styles, dynamic styles based on props, theming, server-side rendering support, and style composition.

**Interview point:**
Emotion is a CSS-in-JS solution that helps write component-level styles in React with dynamic and reusable styling features.

---

## 32. How do you apply global styles using styled-components?

**Answer:**
In styled-components, global styles are applied using `createGlobalStyle`.

Normally, styled-components are scoped to individual components. But sometimes we need global CSS rules for body, html, headings, font family, margin reset, or theme defaults. For that, we use `createGlobalStyle`.

**Example:**

```jsx
import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    font-family: Arial, sans-serif;
    background-color: #f5f5f5;
  }
`;

function App() {
  return (
    <>
      <GlobalStyle />
      <h1>Hello React</h1>
    </>
  );
}
```

The `GlobalStyle` component should usually be placed near the root of the application so that styles apply globally.

Global styles are useful for CSS resets, base typography, body background, theme colors, and common layout defaults.

**Key point:**
`createGlobalStyle` is used when we need global CSS while still working inside styled-components.

---

## 33. Explain the concept of dynamic routing in React.

**Answer:**
Dynamic routing in React means creating routes that can change based on parameters in the URL.

For example, in an e-commerce app, we may have product details pages like `/products/1`, `/products/2`, and `/products/3`. Instead of creating separate routes for every product, we create one dynamic route like `/products/:id`.

**Example:**

```jsx
<Route path="/products/:id" element={<ProductDetails />} />
```

Inside the component, we can access the dynamic value using `useParams()` from React Router.

```jsx
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  return <h1>Product ID: {id}</h1>;
}
```

Dynamic routing is commonly used for user profiles, product details, blog posts, order details, and dashboard pages.

**Interview point:**
Dynamic routing allows us to build flexible routes where part of the URL acts like a variable.

---

## 34. How do you access query parameters in React Router?

**Answer:**
Query parameters are values passed in the URL after a question mark.

For example:

```text
/products?category=mobile&page=2
```

Here, `category` and `page` are query parameters.

In React Router, we can access query parameters using the `useSearchParams` hook.

**Example:**

```jsx
import { useSearchParams } from "react-router-dom";

function Products() {
  const [searchParams] = useSearchParams();

  const category = searchParams.get("category");
  const page = searchParams.get("page");

  return <p>{category} - {page}</p>;
}
```

Query parameters are commonly used for filtering, sorting, searching, pagination, and preserving UI state in the URL.

For example, a product page can store selected category, price range, and page number as query parameters.

**Key point:**
Use `useSearchParams` in React Router to read and update query parameters.

---

## 35. What are path parameters in React Router?

**Answer:**
Path parameters are dynamic values inside the route path.

They are part of the URL structure and are defined using a colon `:` in the route path.

**Example route:**

```jsx
<Route path="/users/:userId" element={<UserDetails />} />
```

If the user visits:

```text
/users/101
```

Then `101` is the value of `userId`.

We can access it using `useParams()`:

```jsx
import { useParams } from "react-router-dom";

function UserDetails() {
  const { userId } = useParams();
  return <h1>User ID: {userId}</h1>;
}
```

Path parameters are useful for pages like user details, product details, blog details, order details, and edit screens.

**Difference from query parameters:**
Path parameters are part of the route path, while query parameters come after `?` in the URL.

---

## 36. How do you use the useRef hook in React?

**Answer:**
The `useRef` hook is used to create a mutable reference that persists across renders.

One common use of `useRef` is to access DOM elements directly. For example, we can focus an input field when a button is clicked.

**Example:**

```jsx
function InputFocus() {
  const inputRef = React.useRef(null);

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <>
      <input ref={inputRef} />
      <button onClick={focusInput}>Focus</button>
    </>
  );
}
```

`useRef` can also store values that should not cause re-render when changed. For example, timer IDs, previous values, or mutable counters.

```jsx
const timerRef = useRef(null);
```

**Important point:**
Changing `ref.current` does not trigger a component re-render, unlike state.

**Interview point:**
`useRef` is useful for DOM access and storing mutable values across renders without causing re-render.

---

## 37. Explain the use of the shouldComponentUpdate method.

**Answer:**
`shouldComponentUpdate` is a lifecycle method used in class components to control whether a component should re-render or not.

By default, React re-renders a component whenever its state or props change. But sometimes, re-rendering is unnecessary and can affect performance. `shouldComponentUpdate` allows us to return `true` or `false` based on whether the update is needed.

**Example:**

```jsx
shouldComponentUpdate(nextProps, nextState) {
  return nextProps.name !== this.props.name;
}
```

If it returns `true`, the component re-renders. If it returns `false`, React skips the re-render.

This method is useful for performance optimization, especially in large applications with expensive rendering.

In modern React, similar optimization can be done using `React.memo`, `useMemo`, and `useCallback`.

**Interview point:**
`shouldComponentUpdate` helps avoid unnecessary re-renders in class components by comparing current and next props or state.

---

## 38. How do you optimize performance in a React application?

**Answer:**
React application performance can be optimized in multiple ways.

First, we should avoid unnecessary re-renders. We can use `React.memo` for components, `useMemo` for expensive calculations, and `useCallback` for memoizing functions passed as props.

Second, we should use proper keys while rendering lists. Stable keys help React update lists efficiently.

Third, we can use code splitting with `React.lazy` and `Suspense` so that large components are loaded only when needed.

Fourth, we should avoid keeping unnecessary global state. State should be kept as local as possible because state updates trigger re-renders.

Fifth, we should optimize images, API calls, bundle size, and avoid unnecessary dependencies.

For large lists, we can use virtualization libraries like `react-window` to render only visible items.

**Example:**

```jsx
const MemoizedComponent = React.memo(MyComponent);
```

**Interview point:**
Performance optimization in React is mainly about reducing unnecessary work, improving rendering efficiency, reducing bundle size, and loading only what is required.

---

## 39. How do you handle errors in React components?

**Answer:**
Errors in React components can be handled using error boundaries and normal error handling techniques.

An error boundary is a React component that catches JavaScript errors in its child component tree and displays a fallback UI instead of crashing the whole application.

Error boundaries are created using class components with `getDerivedStateFromError` and `componentDidCatch`.

**Example:**

```jsx
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.log(error, info);
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong</h1>;
    }

    return this.props.children;
  }
}
```

For API errors, we usually use `try...catch` inside async functions and show error messages using state.

**Key point:**
Error boundaries catch rendering errors, while `try...catch` handles errors in functions, API calls, and event handlers.

---

## 40. What is the difference between useReducer and useState hooks?

**Answer:**
Both `useState` and `useReducer` are used to manage state in functional components, but they are useful in different situations.

`useState` is best for simple state values like strings, numbers, booleans, input values, toggles, and small objects.

**Example:**

```jsx
const [count, setCount] = useState(0);
```

`useReducer` is better when state logic is complex or when the next state depends on different action types. It works similar to Redux. We define a reducer function that receives the current state and an action, and returns the new state.

**Example:**

```jsx
function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    default:
      return state;
  }
}

const [state, dispatch] = useReducer(reducer, { count: 0 });
```

**Interview point:**
Use `useState` for simple state and `useReducer` for complex state transitions or multiple related state updates.

---

## 41. How do you implement code splitting in a React application?

**Answer:**
Code splitting means dividing the JavaScript bundle into smaller chunks and loading them only when needed.

In React, code splitting can be implemented using `React.lazy` and `Suspense`. This improves performance because the browser does not need to download the entire application code during initial load.

**Example:**

```jsx
import React, { Suspense } from "react";

const Dashboard = React.lazy(() => import("./Dashboard"));

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Dashboard />
    </Suspense>
  );
}
```

A common use case is route-based code splitting. For example, load the dashboard page only when the user visits the dashboard route.

Code splitting is very useful in large applications because it reduces initial bundle size, improves loading speed, and gives better user experience.

**Interview point:**
Code splitting helps load only the required code instead of loading the full application at once.

---

## 42. Explain the concept of server-side rendering in React.

**Answer:**
Server-side rendering, or SSR, means rendering React components on the server and sending fully formed HTML to the browser.

In normal client-side rendering, the browser downloads JavaScript first, then React builds the UI in the browser. This can take time, especially on slow devices or networks.

With SSR, the server generates the initial HTML and sends it to the browser. The user can see the content faster. After that, React attaches event handlers on the client side through a process called hydration.

SSR is useful for improving initial page load performance and SEO, especially for blogs, e-commerce sites, marketing pages, and public content websites.

Frameworks like Next.js provide built-in support for server-side rendering.

**Key benefits:**
- Better SEO.
- Faster first content display.
- Better performance for content-heavy pages.

**Interview point:**
SSR means rendering React on the server first, then hydrating it on the client side for interactivity.

---

## 43. How do you manage state in a large-scale React application?

**Answer:**
In a large-scale React application, state should be managed carefully based on the type and usage of data.

First, local component state should be managed using `useState` or `useReducer`. For example, input values, modal open status, and small UI toggles should stay local.

Second, shared state can be managed using Context API when multiple components need the same data, such as theme, language, or authenticated user.

Third, for complex global state, we can use state management libraries like Redux Toolkit, Zustand, MobX, or Recoil.

Fourth, server state such as API data, caching, loading, and error status can be managed using libraries like React Query or SWR.

A good approach is not to put everything in global state. Unnecessary global state makes the app complex and harder to maintain.

**Interview point:**
In large apps, I would separate local UI state, global app state, and server state. This keeps the application scalable and maintainable.

---

## 44. What are the advantages and disadvantages of using Redux with React?

**Answer:**
Redux is a state management library used to manage global state in React applications.

The main advantage of Redux is predictable state management. It stores application state in a central store, and state changes happen through actions and reducers. This makes debugging easier, especially in large applications.

Redux is useful when many components need access to the same data, such as user information, cart data, permissions, or application settings.

Redux Toolkit has made Redux much easier by reducing boilerplate and providing better defaults.

**Advantages:**
- Centralized state management.
- Predictable state updates.
- Easier debugging with Redux DevTools.
- Good for large applications.
- Strong ecosystem.

**Disadvantages:**
- Can be unnecessary for small applications.
- Adds extra complexity.
- Requires learning actions, reducers, store, and middleware.
- Too much global state can make the app harder to maintain.

**Interview point:**
Redux is powerful for complex shared state, but for small apps, `useState`, `useReducer`, and Context API may be enough.

---

## 45. How do you handle authentication and authorization in a React application?

**Answer:**
Authentication means verifying who the user is, and authorization means checking what the user is allowed to access.

In a React application, authentication usually starts with a login form. The user submits credentials, and the backend returns a token such as JWT or a session-based response. The token is stored securely and used for future API requests.

After login, we store user information in state, Context API, Redux, or another state management tool.

For protected routes, we check whether the user is logged in before allowing access.

**Example:**

```jsx
function ProtectedRoute({ children }) {
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  if (!isLoggedIn) {
    return <Navigate to="/login" />;
  }

  return children;
}
```

Authorization is handled by checking roles or permissions. For example, only an admin can access the admin dashboard.

**Important point:**
Frontend route protection improves user experience, but real security must always be enforced on the backend also.

---

## 46. Explain the React Fiber architecture.

**Answer:**
React Fiber is the internal architecture of React used for rendering and updating the UI efficiently.

Before Fiber, React rendering was mostly synchronous. If React started rendering a large component tree, it could block the main thread until the work was complete. This could make the UI feel slow or unresponsive.

Fiber introduced a new rendering engine that breaks rendering work into smaller units. React can pause, prioritize, resume, or cancel work when needed. This helps React handle complex UI updates more smoothly.

Fiber enables features like concurrent rendering, better scheduling, error boundaries, suspense, and smoother user interactions.

In simple words, React Fiber helps React decide what work is important and when it should be performed.

For example, user input should be handled with higher priority than rendering a large hidden section of the UI.

**Interview point:**
React Fiber is React's reconciliation engine that improves rendering performance by splitting work into small units and prioritizing updates.

---

## 47. How do you test React components?

**Answer:**
React components can be tested using tools like Jest and React Testing Library.

Jest is commonly used as the test runner and assertion library. React Testing Library is used to render components and test them from the user's perspective.

The main idea is to test what the user sees and does, rather than testing internal implementation details.

**Example:**

```jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

function Button({ onClick }) {
  return <button onClick={onClick}>Click Me</button>;
}

test("calls function when button is clicked", async () => {
  const handleClick = jest.fn();
  render(<Button onClick={handleClick} />);

  await userEvent.click(screen.getByText("Click Me"));

  expect(handleClick).toHaveBeenCalledTimes(1);
});
```

We can test rendering, user interactions, form validation, API behavior using mocks, and route behavior.

**Interview point:**
React testing should focus on behavior and user experience, not only implementation details.

---

## 48. How do you implement infinite scrolling in a React application?

**Answer:**
Infinite scrolling means loading more data automatically when the user reaches the bottom of a page or list.

In React, we can implement infinite scrolling using scroll event listeners or the Intersection Observer API. The Intersection Observer approach is preferred because it is more efficient.

The idea is to place a target element at the bottom of the list. When that element becomes visible, we fetch the next set of data.

**Basic concept:**

```jsx
useEffect(() => {
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      loadMoreItems();
    }
  });

  if (loaderRef.current) {
    observer.observe(loaderRef.current);
  }

  return () => observer.disconnect();
}, []);
```

In real applications, we also manage loading state, error state, page number, and whether more data is available.

**Interview point:**
Infinite scrolling improves user experience for large lists by loading data gradually instead of loading everything at once.

---

## 49. What are render props and how are they used?

**Answer:**
Render props is a React pattern used for sharing logic between components.

A render prop is a prop whose value is a function. The component uses that function to decide what UI should be rendered.

**Example:**

```jsx
function MouseTracker({ render }) {
  const [position, setPosition] = React.useState({ x: 0, y: 0 });

  return (
    <div onMouseMove={(e) => setPosition({ x: e.clientX, y: e.clientY })}>
      {render(position)}
    </div>
  );
}
```

Usage:

```jsx
<MouseTracker render={(position) => (
  <p>X: {position.x}, Y: {position.y}</p>
)} />
```

Render props were commonly used before hooks to share reusable logic like mouse tracking, data fetching, or form handling.

In modern React, custom hooks are often preferred because they are simpler. But render props are still important to understand because many libraries and older codebases use this pattern.

**Key point:**
Render props share logic by passing a function that returns UI.

---

## 50. How do you handle asynchronous operations in React?

**Answer:**
Asynchronous operations in React are usually handled using `async/await`, promises, and the `useEffect` hook.

A common example is fetching data from an API when a component loads.

**Example:**

```jsx
function Users() {
  const [users, setUsers] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("/api/users");
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return <ul>{users.map(user => <li key={user.id}>{user.name}</li>)}</ul>;
}
```

In real apps, we also handle cancellation, retries, caching, and race conditions. Libraries like React Query and SWR are useful for server state management.

**Interview point:**
Async operations should handle loading, success, and error states properly.

---

## 51. Explain the concept of memoization in React.

**Answer:**
Memoization is an optimization technique where we store the result of an expensive operation and reuse it when the inputs have not changed.

In React, memoization is mainly used to avoid unnecessary calculations, unnecessary function recreation, and unnecessary component re-renders.

React provides tools like `React.memo`, `useMemo`, and `useCallback`.

`React.memo` memoizes a component. It prevents re-rendering if props have not changed.

```jsx
const UserCard = React.memo(function UserCard({ user }) {
  return <h1>{user.name}</h1>;
});
```

`useMemo` memoizes a calculated value.

```jsx
const total = useMemo(() => calculateTotal(items), [items]);
```

`useCallback` memoizes a function.

```jsx
const handleClick = useCallback(() => {
  console.log("Clicked");
}, []);
```

**Important point:**
Memoization should be used when there is a real performance need. Overusing it can make code more complex without much benefit.

---

## 52. How do you use the useMemo and useCallback hooks?

**Answer:**
`useMemo` and `useCallback` are React hooks used for performance optimization.

`useMemo` is used to memoize a computed value. It recalculates the value only when its dependencies change.

**Example:**

```jsx
const filteredUsers = useMemo(() => {
  return users.filter(user => user.active);
}, [users]);
```

Here, `filteredUsers` is recalculated only when `users` changes.

`useCallback` is used to memoize a function. It returns the same function reference unless its dependencies change.

**Example:**

```jsx
const handleClick = useCallback(() => {
  console.log("Clicked");
}, []);
```

`useCallback` is useful when passing functions to memoized child components. It prevents unnecessary re-renders caused by new function references.

**Difference:**
- `useMemo` memoizes a value.
- `useCallback` memoizes a function.

**Interview point:**
Both hooks help optimize performance, but they should be used carefully only when needed.

---

## 53. How do you implement a custom hook in React?

**Answer:**
A custom hook is a reusable function that uses React hooks internally.

Custom hooks help us extract and reuse logic across multiple components. A custom hook name must start with `use`, such as `useFetch`, `useAuth`, or `useLocalStorage`.

**Example:**

```jsx
function useCounter(initialValue = 0) {
  const [count, setCount] = React.useState(initialValue);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);

  return { count, increment, decrement };
}
```

Usage:

```jsx
function Counter() {
  const { count, increment } = useCounter(0);

  return <button onClick={increment}>{count}</button>;
}
```

Custom hooks are commonly used for API calls, form handling, authentication, local storage, window size, debouncing, and reusable UI logic.

**Interview point:**
Custom hooks improve code reuse and keep components clean by moving reusable logic outside components.

---

## 54. Explain the difference between React.memo and useMemo.

**Answer:**
`React.memo` and `useMemo` are both used for optimization, but they work at different levels.

`React.memo` is used to memoize a component. It prevents a component from re-rendering when its props have not changed.

**Example:**

```jsx
const UserCard = React.memo(function UserCard({ user }) {
  return <h1>{user.name}</h1>;
});
```

`useMemo` is used inside a component to memoize a calculated value. It avoids recalculating expensive values unless dependencies change.

**Example:**

```jsx
const total = useMemo(() => calculateTotal(items), [items]);
```

**Main difference:**
- `React.memo` memoizes the entire component.
- `useMemo` memoizes a value inside a component.

In real applications, we may use both together. For example, a parent component can memoize calculated data using `useMemo`, and a child component can be wrapped with `React.memo` to avoid unnecessary re-renders.

**Interview point:**
`React.memo` is for component rendering optimization, while `useMemo` is for value calculation optimization.

---

## 55. How do you manage side effects in a React application?

**Answer:**
Side effects in React are managed mainly using the `useEffect` hook in functional components.

A side effect is any operation that affects something outside the component render flow. Examples include API calls, timers, event listeners, subscriptions, DOM updates, local storage, and WebSocket connections.

**Example:**

```jsx
useEffect(() => {
  fetch("/api/users")
    .then(response => response.json())
    .then(data => setUsers(data));
}, []);
```

The dependency array controls when the effect runs.

- No dependency array: runs after every render.
- Empty array `[]`: runs only once after initial render.
- With dependencies: runs when dependencies change.

Cleanup is also important.

```jsx
useEffect(() => {
  const handleResize = () => console.log(window.innerWidth);
  window.addEventListener("resize", handleResize);

  return () => window.removeEventListener("resize", handleResize);
}, []);
```

**Interview point:**
Side effects should be separated from rendering logic, and cleanup should be done properly to avoid memory leaks.

---

## 56. What are the best practices for structuring a React application?

**Answer:**
A good React application structure should be clean, scalable, and easy to maintain.

First, components should be divided into small reusable pieces. For example, Button, Input, Modal, Header, and Card can be reusable components.

Second, we should separate concerns. UI components, business logic, API services, hooks, utilities, and styles should be organized properly.

A common structure is:

```text
src/
  components/
  pages/
  hooks/
  services/
  context/
  utils/
  styles/
  routes/
```

Third, state should be placed where it is needed. Local state should remain local, and only truly shared state should move to Context or Redux.

Fourth, components should have meaningful names and avoid too much logic inside JSX.

Fifth, reusable logic should be moved into custom hooks.

Sixth, API calls should be kept in service files instead of directly writing them everywhere.

**Interview point:**
A well-structured React app improves readability, reusability, testing, debugging, and long-term maintainability.

---

## 57. How do you handle animations in React?

**Answer:**
Animations in React can be handled using CSS animations, CSS transitions, or animation libraries.

For simple animations like hover effects, fade-in, slide, or button transitions, CSS is enough.

**Example:**

```css
.button {
  transition: transform 0.3s ease;
}

.button:hover {
  transform: scale(1.05);
}
```

For more complex animations, libraries like Framer Motion, React Spring, or GSAP can be used.

**Example using Framer Motion:**

```jsx
import { motion } from "framer-motion";

function Box() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      Hello
    </motion.div>
  );
}
```

Animations should be used carefully. Too many animations can reduce performance and disturb user experience.

**Interview point:**
For simple effects, CSS is enough. For complex interactive animations, libraries like Framer Motion are commonly used.

---

## 58. How do you use React.lazy and Suspense for lazy loading components?

**Answer:**
`React.lazy` and `Suspense` are used for lazy loading components in React.

Lazy loading means loading a component only when it is needed instead of including it in the initial JavaScript bundle. This improves application performance by reducing initial load time.

**Example:**

```jsx
import React, { Suspense } from "react";

const About = React.lazy(() => import("./About"));

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <About />
    </Suspense>
  );
}
```

Here, the `About` component is loaded only when React needs to render it. Until it loads, the fallback UI is displayed.

This is very useful for route-based code splitting.

```jsx
<Route path="/about" element={
  <Suspense fallback={<p>Loading...</p>}>
    <About />
  </Suspense>
} />
```

**Interview point:**
`React.lazy` dynamically imports components, and `Suspense` shows fallback UI while the component is loading.

---

## 59. Explain the concept of reconciliation in React.

**Answer:**
Reconciliation is the process React uses to update the UI efficiently when state or props change.

When a component's data changes, React creates a new virtual DOM tree. Then it compares the new virtual DOM with the previous virtual DOM. This comparison process is called diffing.

After finding the differences, React updates only the necessary parts of the actual DOM instead of re-rendering the entire page.

For example, if only one list item changes, React tries to update only that item, not the whole list.

Keys are very important in reconciliation because they help React identify list items correctly.

**Example:**

```jsx
items.map(item => <li key={item.id}>{item.name}</li>)
```

If keys are stable, React can efficiently track which item changed, moved, or got removed.

**Interview point:**
Reconciliation is React's efficient UI update process where it compares virtual DOM trees and updates only the changed parts of the real DOM.

---

## 60. How do you implement a theme switcher in a React application using Context API and styled-components?

**Answer:**
A theme switcher can be implemented using Context API to store the current theme and styled-components to apply theme-based styles.

The Context API helps share the theme value across the application without passing props manually. Styled-components provides `ThemeProvider`, which makes theme values available inside styled components.

**Example:**

```jsx
import React, { createContext, useContext, useState } from "react";
import styled, { ThemeProvider } from "styled-components";

const ThemeContext = createContext();

const lightTheme = {
  background: "white",
  color: "black"
};

const darkTheme = {
  background: "black",
  color: "white"
};

const Container = styled.div`
  background: ${(props) => props.theme.background};
  color: ${(props) => props.theme.color};
  min-height: 100vh;
`;

function ThemeProviderWrapper({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <ThemeProvider theme={theme === "light" ? lightTheme : darkTheme}>
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}

function AppContent() {
  const { toggleTheme } = useContext(ThemeContext);

  return (
    <Container>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </Container>
  );
}
```

**Interview point:**
Context manages the selected theme globally, and styled-components applies styles dynamically using `ThemeProvider`.
