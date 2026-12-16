# Redux Interview Questions and Answers for Frontend Developer

## 1. What is Redux?

**Answer:**

Redux is a **state management library** mainly used with React applications to manage application-level data in a predictable way.

In a React application, small data can be handled using `useState`, and shared data can be handled using Context API. But when the application becomes large, many components may need the same data, like user details, authentication status, cart items, theme, or API response data. Passing that data through props from parent to child becomes difficult. This problem is called **prop drilling**.

Redux solves this by keeping the common state in a centralized place called the **store**. Any component can read data from the store and update data by dispatching actions.

In interviews, I would say Redux helps us manage global state in a predictable, maintainable, and debuggable way.

**Key points:**

- Redux is used for global state management.
- It stores application data in one centralized store.
- State is updated using actions and reducers.
- It makes large applications easier to maintain.
- It is commonly used with React using `react-redux`.

---

## 2. Why do we use Redux in React?

**Answer:**

We use Redux in React when multiple components need to access or update the same data. React itself manages component-level state very well using hooks like `useState` and `useReducer`. But when the same data is required in many unrelated components, passing props again and again becomes complex.

For example, in an e-commerce application, cart data may be needed in the header, product page, cart page, checkout page, and payment page. Instead of passing cart data through many components, we can store it in Redux and access it wherever needed.

Redux is also useful because it gives a clear flow of data. A component dispatches an action, the reducer updates the state, and the UI receives the updated state. This makes debugging easier.

**Key points:**

- Redux avoids prop drilling.
- Redux manages shared state globally.
- Redux provides predictable state updates.
- Redux is useful for large and complex applications.
- Redux works well with debugging tools like Redux DevTools.

---

## 3. What is the Redux store?

**Answer:**

The Redux store is the **central place where the complete application state is stored**. We can think of it like a single object that contains all important global data of the application.

For example, the store may contain user data, authentication status, cart items, product list, loading status, and error messages.

Components do not directly modify the store. Instead, they dispatch actions. These actions are handled by reducers, and reducers return the updated state. The store then notifies the UI about the change.

**Example:**

```js
const initialState = {
  user: null,
  isLoggedIn: false,
  cartItems: []
};
```

**Key points:**

- Store holds the global state.
- Store is read-only from the component side.
- State changes only through reducers.
- One application usually has one Redux store.
- Components subscribe to store data using selectors.

---

## 4. What are actions in Redux?

**Answer:**

Actions are plain JavaScript objects that describe **what happened** in the application.

An action usually contains a `type` property. The `type` tells the reducer what kind of operation needs to be performed. An action can also contain extra data, which is usually called `payload`.

For example, when a user adds a product to cart, we can dispatch an action with type `ADD_TO_CART` and send the selected product as payload.

**Example:**

```js
const addToCartAction = {
  type: "ADD_TO_CART",
  payload: {
    id: 1,
    name: "Laptop",
    price: 50000
  }
};
```

**Key points:**

- Actions describe events.
- Actions are plain JavaScript objects.
- Every action has a `type`.
- Extra data is passed using `payload`.
- Actions are dispatched from components.

---

## 5. What is a reducer in Redux?

**Answer:**

A reducer is a pure function that takes the current state and an action as input, and returns the new updated state.

Reducers contain the logic for updating Redux state. They do not directly change the existing state. Instead, they return a new copy of the state with updated values. This is important because Redux follows immutability.

For example, if we want to add a new item to the cart, the reducer will take the current cart items and return a new array with the new item added.

**Example:**

```js
const initialState = {
  cartItems: []
};

function cartReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_TO_CART":
      return {
        ...state,
        cartItems: [...state.cartItems, action.payload]
      };

    default:
      return state;
  }
}
```

**Key points:**

- Reducer updates state based on action.
- Reducer must be a pure function.
- Reducer should not mutate existing state.
- Reducer returns a new state object.
- Reducers are the main place for state update logic.

---

## 6. What is dispatch in Redux?

**Answer:**

Dispatch is a method used to send an action to the Redux store.

When a user performs an operation in the UI, like clicking a button, submitting a form, logging in, or adding an item to cart, the component dispatches an action. Redux then sends this action to the reducer. The reducer checks the action type and updates the state accordingly.

In React Redux, we use the `useDispatch` hook to dispatch actions from functional components.

**Example:**

```js
import { useDispatch } from "react-redux";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch({
      type: "ADD_TO_CART",
      payload: product
    });
  };

  return <button onClick={handleAddToCart}>Add to Cart</button>;
}
```

**Key points:**

- Dispatch sends actions to the store.
- Components use dispatch to request state updates.
- Dispatch does not directly update state.
- Reducer updates state after receiving the action.
- In React Redux, `useDispatch()` is used.

---

## 7. What is the flow of data in Redux?

**Answer:**

Redux follows a **one-way data flow**. This means data moves in one clear direction, which makes the application predictable.

The flow is:

1. User interacts with the UI.
2. Component dispatches an action.
3. Action is sent to the reducer.
4. Reducer updates the state.
5. Store saves the new state.
6. React component receives the updated state and re-renders.

For example, when a user clicks “Add to Cart”, the component dispatches an `ADD_TO_CART` action. The reducer receives that action, adds the product to the cart array, and the UI updates automatically.

**Key points:**

- UI dispatches action.
- Reducer handles action.
- Store updates state.
- Component receives new state.
- UI re-renders based on updated data.

---

## 8. What is React Redux?

**Answer:**

React Redux is the official library that connects Redux with React applications.

Redux itself is a state management library, but React components need a way to communicate with the Redux store. React Redux provides tools like `Provider`, `useSelector`, and `useDispatch`.

`Provider` makes the Redux store available to the entire React application. `useSelector` is used to read data from the store. `useDispatch` is used to dispatch actions from components.

**Example:**

```js
import { Provider } from "react-redux";
import store from "./store";

function App() {
  return (
    <Provider store={store}>
      <Home />
    </Provider>
  );
}
```

**Key points:**

- React Redux connects React with Redux.
- `Provider` gives store access to components.
- `useSelector` reads state.
- `useDispatch` sends actions.
- It is commonly used in React Redux applications.

---

## 9. What is useSelector in Redux?

**Answer:**

`useSelector` is a React Redux hook used to read data from the Redux store inside a functional component.

It accepts a function as an argument. That function receives the complete Redux state and returns the specific value required by the component.

For example, if the Redux store has cart data, we can use `useSelector` to get cart items in the header component and display the cart count.

**Example:**

```js
import { useSelector } from "react-redux";

function Header() {
  const cartItems = useSelector((state) => state.cart.cartItems);

  return <h3>Cart Items: {cartItems.length}</h3>;
}
```

**Key points:**

- `useSelector` reads data from Redux store.
- It replaces the older `mapStateToProps` approach.
- It re-renders the component when selected state changes.
- It should select only required data.
- It is used inside functional components.

---

## 10. What is useDispatch in Redux?

**Answer:**

`useDispatch` is a React Redux hook used to dispatch actions from a functional component.

When we want to update Redux state, we call `dispatch()` and pass an action. The action reaches the reducer, and the reducer updates the store.

For example, when a user clicks a logout button, we can dispatch a `logout` action to clear user data from the Redux store.

**Example:**

```js
import { useDispatch } from "react-redux";

function LogoutButton() {
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
  };

  return <button onClick={handleLogout}>Logout</button>;
}
```

**Key points:**

- `useDispatch` is used to send actions.
- It is used inside React functional components.
- It helps update Redux state indirectly.
- Reducer handles the dispatched action.
- Commonly used for login, logout, cart, forms, and API states.

---

## 11. What is Redux Toolkit?

**Answer:**

Redux Toolkit is the official and recommended way to write Redux code.

Earlier Redux required a lot of boilerplate code like action types, action creators, switch cases, and manual store configuration. Redux Toolkit reduces this boilerplate and makes Redux easier to write and maintain.

Redux Toolkit provides methods like `configureStore`, `createSlice`, and `createAsyncThunk`.

The most commonly used feature is `createSlice`, which allows us to write reducer logic and actions together in one place.

**Key points:**

- Redux Toolkit is the modern way to use Redux.
- It reduces boilerplate code.
- It provides `createSlice`.
- It includes good default middleware.
- It makes Redux code cleaner and easier.

---

## 12. What is createSlice in Redux Toolkit?

**Answer:**

`createSlice` is a function from Redux Toolkit used to create Redux state, reducers, and actions in one place.

A slice represents one part of the Redux store. For example, we can have a `userSlice`, `cartSlice`, `productSlice`, or `authSlice`.

Inside `createSlice`, we define the slice name, initial state, and reducers. Redux Toolkit automatically creates action creators for each reducer function.

**Example:**

```js
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: []
  },
  reducers: {
    addToCart: (state, action) => {
      state.cartItems.push(action.payload);
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        item => item.id !== action.payload
      );
    }
  }
});

export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
```

**Key points:**

- `createSlice` creates reducer and actions together.
- It reduces manual Redux code.
- It allows simple-looking state updates.
- Internally, it uses Immer to handle immutability.
- It is the most common Redux Toolkit feature.

---

## 13. What is configureStore in Redux Toolkit?

**Answer:**

`configureStore` is used to create and configure the Redux store in Redux Toolkit.

It is better than the older `createStore` because it automatically includes useful default middleware, Redux DevTools support, and simpler reducer configuration.

We pass all slice reducers inside the `reducer` object. Each key becomes a section in the Redux state.

**Example:**

```js
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import authReducer from "./authSlice";

const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer
  }
});

export default store;
```

**Key points:**

- `configureStore` creates Redux store.
- It is part of Redux Toolkit.
- It automatically sets up Redux DevTools.
- It adds default middleware.
- It combines reducers easily.

---

## 14. What is the difference between Redux and Redux Toolkit?

**Answer:**

Redux is the core state management library. Redux Toolkit is a wrapper around Redux that makes Redux easier to use.

In traditional Redux, we manually create action types, action creators, reducers, and store configuration. This creates more boilerplate code. In Redux Toolkit, we use `createSlice` and `configureStore`, which automatically generate actions and simplify reducers.

Redux Toolkit is now the recommended approach because it reduces code, prevents common mistakes, and improves maintainability.

**Key points:**

| Redux | Redux Toolkit |
|---|---|
| Older manual approach | Modern recommended approach |
| More boilerplate | Less boilerplate |
| Manual action types | Auto-generated actions |
| Manual store setup | Easy `configureStore` |
| Immutability must be handled manually | Uses Immer internally |

---

## 15. What is immutability in Redux?

**Answer:**

Immutability means we should not directly modify the existing state. Instead, we should create a new copy of the state with the required changes.

Redux depends on immutability to detect state changes. If we directly mutate the state, Redux may not properly detect the update, and the UI may not re-render correctly.

In traditional Redux, we use spread operators to create new objects or arrays. In Redux Toolkit, we can write code that looks like mutation, but internally it uses Immer to create immutable updates safely.

**Example in traditional Redux:**

```js
return {
  ...state,
  count: state.count + 1
};
```

**Example in Redux Toolkit:**

```js
increment: (state) => {
  state.count += 1;
}
```

**Key points:**

- Do not directly mutate Redux state.
- Return a new state object.
- Immutability helps Redux detect changes.
- Redux Toolkit makes immutable updates easier.
- It prevents unexpected bugs.

---

## 16. What is middleware in Redux?

**Answer:**

Middleware in Redux is used to add extra logic between dispatching an action and reaching the reducer.

Normally, when we dispatch an action, it directly goes to the reducer. Middleware can intercept that action and perform tasks like logging, API calls, error handling, authentication token handling, or async operations.

For example, Redux Thunk is a middleware that allows us to write asynchronous logic in Redux.

**Key points:**

- Middleware sits between action and reducer.
- It is used for async logic and side effects.
- It can log actions.
- It can handle API calls.
- Redux Toolkit includes thunk middleware by default.

---

## 17. What is Redux Thunk?

**Answer:**

Redux Thunk is a middleware that allows us to write asynchronous logic in Redux.

In normal Redux, actions are plain objects. But with Redux Thunk, action creators can return a function instead of an object. This function receives `dispatch` and `getState`, so we can perform API calls and dispatch actions based on success or failure.

For example, when fetching user data, we first dispatch a loading action, then call the API, then dispatch success or error action.

**Example:**

```js
const fetchUsers = () => {
  return async (dispatch) => {
    dispatch({ type: "users/loading" });

    try {
      const response = await fetch("/api/users");
      const data = await response.json();

      dispatch({ type: "users/success", payload: data });
    } catch (error) {
      dispatch({ type: "users/error", payload: error.message });
    }
  };
};
```

**Key points:**

- Redux Thunk handles async operations.
- It allows action creators to return functions.
- It is useful for API calls.
- It receives `dispatch` and `getState`.
- It is included by default in Redux Toolkit.

---

## 18. What is createAsyncThunk?

**Answer:**

`createAsyncThunk` is a Redux Toolkit function used to handle asynchronous operations like API calls.

It automatically creates three action states:

- `pending`
- `fulfilled`
- `rejected`

This is useful because API calls usually need loading, success, and error states. Instead of manually writing three actions, `createAsyncThunk` handles them for us.

**Example:**

```js
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    return response.json();
  }
);

const userSlice = createSlice({
  name: "users",
  initialState: {
    data: [],
    loading: false,
    error: null
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export default userSlice.reducer;
```

**Key points:**

- Used for async API calls.
- Automatically creates pending, fulfilled, and rejected actions.
- Reduces boilerplate.
- Works with `extraReducers`.
- Commonly used in Redux Toolkit projects.

---

## 19. What is extraReducers in Redux Toolkit?

**Answer:**

`extraReducers` is used in Redux Toolkit when a slice needs to respond to actions that are not defined inside its own `reducers` section.

It is commonly used with `createAsyncThunk`. Since `createAsyncThunk` creates external actions like `pending`, `fulfilled`, and `rejected`, we handle those actions inside `extraReducers`.

For example, when fetching users from an API, `extraReducers` handles loading state, success data, and error messages.

**Key points:**

- `extraReducers` handles external actions.
- Commonly used with `createAsyncThunk`.
- It manages async states.
- It does not auto-generate actions like reducers do.
- It is useful when multiple slices need to respond to the same action.

---

## 20. What is Provider in React Redux?

**Answer:**

`Provider` is a component from React Redux that makes the Redux store available to the entire React application.

We usually wrap the main `App` component with `Provider` and pass the store as a prop. After this, any component inside the app can access Redux state using `useSelector` and dispatch actions using `useDispatch`.

**Example:**

```js
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import store from "./store";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>
);
```

**Key points:**

- Provider connects Redux store with React app.
- It wraps the root component.
- It receives store as a prop.
- It allows child components to access Redux.
- Without Provider, hooks like `useSelector` will not work.

---

## 21. What is the difference between useState and Redux?

**Answer:**

`useState` is used for local component state, while Redux is used for global application state.

If the data is used only inside one component, `useState` is enough. For example, opening and closing a modal, handling input value, or toggling a dropdown can be managed with `useState`.

But if the same data is required in many components, Redux is better. For example, logged-in user details, cart items, theme, and permissions can be stored in Redux.

**Key points:**

| useState | Redux |
|---|---|
| Local state | Global state |
| Used inside one component | Used across many components |
| Simple and lightweight | Better for complex state |
| No extra setup | Requires store setup |
| Good for small UI state | Good for shared app state |

---

## 22. What is the difference between Context API and Redux?

**Answer:**

Context API and Redux both can be used to share data across components, but they are not exactly the same.

Context API is built into React and is useful for simple global data like theme, language, or logged-in user. Redux is more powerful and better for complex state management, frequent updates, async operations, and debugging.

If the application is small, Context API may be enough. But for large applications with complex data flow, Redux is more maintainable.

**Key points:**

| Context API | Redux |
|---|---|
| Built into React | External library |
| Good for simple global data | Good for complex app state |
| Less setup | More structured |
| Can cause re-render issues if not optimized | Better state debugging |
| No built-in async pattern | Supports middleware and thunks |

---

## 23. What is prop drilling and how does Redux solve it?

**Answer:**

Prop drilling means passing data from parent component to child component through multiple intermediate components, even if those intermediate components do not need the data.

For example, if the parent component has user data and a deeply nested child needs it, we may pass it through many components. This makes the code difficult to maintain.

Redux solves this by storing the data in a central store. Any component can directly access the required data from Redux using `useSelector`, without depending on parent-child prop passing.

**Key points:**

- Prop drilling means passing props through many levels.
- It makes code messy in large applications.
- Redux stores data globally.
- Components can directly access state from store.
- Redux improves maintainability.

---

## 24. What is Redux DevTools?

**Answer:**

Redux DevTools is a browser extension used to debug Redux state changes.

It shows every action dispatched in the application, the previous state, the next state, and the difference between them. It also allows time-travel debugging, which means we can move back and forward between previous states.

Redux DevTools is very useful in large applications because we can clearly see why and how the state changed.

**Key points:**

- Helps debug Redux applications.
- Shows actions and state changes.
- Supports time-travel debugging.
- Makes state updates easy to trace.
- Automatically supported by Redux Toolkit.

---

## 25. What is a selector in Redux?

**Answer:**

A selector is a function used to get specific data from the Redux state.

Instead of directly accessing deeply nested state in every component, we can create selector functions. This improves code readability and reusability.

For example, we can create a selector to get cart items or logged-in user details.

**Example:**

```js
export const selectCartItems = (state) => state.cart.cartItems;
export const selectCartCount = (state) => state.cart.cartItems.length;
```

**Usage:**

```js
const cartCount = useSelector(selectCartCount);
```

**Key points:**

- Selector extracts data from Redux state.
- It improves code reuse.
- It keeps components cleaner.
- It avoids repeated state access logic.
- It can be optimized using memoization.

---

## 26. What is memoized selector in Redux?

**Answer:**

A memoized selector is a selector that remembers its previous result and recalculates only when the input state changes.

This is useful when we perform expensive calculations from Redux state, like filtering, sorting, or computing totals.

In Redux, we commonly use the `reselect` library or Redux Toolkit’s `createSelector` to create memoized selectors.

**Example:**

```js
import { createSelector } from "@reduxjs/toolkit";

const selectCartItems = (state) => state.cart.cartItems;

export const selectCartTotal = createSelector(
  [selectCartItems],
  (cartItems) => {
    return cartItems.reduce((total, item) => total + item.price, 0);
  }
);
```

**Key points:**

- Memoized selector avoids unnecessary recalculation.
- Useful for derived data.
- Improves performance.
- Commonly created using `createSelector`.
- Best for filtering, sorting, and calculations.

---

## 27. What is the difference between mapStateToProps and useSelector?

**Answer:**

`mapStateToProps` was used in older class-based React Redux components with the `connect` function. `useSelector` is used in modern functional components.

Both are used to read Redux state, but `useSelector` is simpler and works directly inside functional components.

**Example with useSelector:**

```js
const user = useSelector((state) => state.auth.user);
```

**Key points:**

| mapStateToProps | useSelector |
|---|---|
| Older approach | Modern hook approach |
| Used with connect | Used directly in functional component |
| More boilerplate | Less code |
| Common in class components | Common in functional components |
| Requires `connect()` | No connect needed |

---

## 28. What is the difference between mapDispatchToProps and useDispatch?

**Answer:**

`mapDispatchToProps` was used in older React Redux code with the `connect` function to dispatch actions. `useDispatch` is the modern hook used in functional components.

With `useDispatch`, we can directly get the dispatch function and call action creators inside event handlers.

**Example:**

```js
const dispatch = useDispatch();

dispatch(addToCart(product));
```

**Key points:**

| mapDispatchToProps | useDispatch |
|---|---|
| Older approach | Modern approach |
| Used with connect | Used as a hook |
| More setup | Simple to use |
| Used in class components | Used in functional components |
| Dispatch passed as prop | Dispatch used directly |

---

## 29. How do you handle API data in Redux?

**Answer:**

To handle API data in Redux, we usually store three states: data, loading, and error.

When the API request starts, loading is set to true. If the API call succeeds, data is saved and loading becomes false. If the API fails, error is saved and loading becomes false.

In Redux Toolkit, we usually use `createAsyncThunk` to handle this pattern.

**Example state:**

```js
const initialState = {
  users: [],
  loading: false,
  error: null
};
```

**Key points:**

- Store API response data.
- Track loading state.
- Track error state.
- Use `createAsyncThunk` for async calls.
- Show loader, data, or error based on state.

---

## 30. How do you structure Redux files in a React project?

**Answer:**

A clean Redux project structure separates store configuration and feature slices.

For a small or medium project, we can create a `redux` or `store` folder. Inside it, we can keep `store.js` and separate slices like `authSlice.js`, `cartSlice.js`, and `productSlice.js`.

For larger projects, feature-based structure is better. Each feature contains its own slice, components, API calls, and selectors.

**Example:**

```txt
src/
  app/
    store.js
  features/
    auth/
      authSlice.js
      authAPI.js
    cart/
      cartSlice.js
    products/
      productSlice.js
  components/
  pages/
```

**Key points:**

- Keep Redux logic organized.
- Use feature-based folders.
- Separate store and slices.
- Keep selectors reusable.
- Avoid putting all Redux code in one file.

---

## 31. How do you add Redux Toolkit to a React project?

**Answer:**

To add Redux Toolkit to a React project, we install `@reduxjs/toolkit` and `react-redux`.

Then we create a Redux store using `configureStore`, create slices using `createSlice`, wrap the app with `Provider`, and use `useSelector` and `useDispatch` inside components.

**Commands:**

```bash
npm install @reduxjs/toolkit react-redux
```

**Basic setup:**

```js
// store.js
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer
  }
});
```

```js
// counterSlice.js
import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: {
    value: 0
  },
  reducers: {
    increment: (state) => {
      state.value += 1;
    }
  }
});

export const { increment } = counterSlice.actions;
export default counterSlice.reducer;
```

**Key points:**

- Install Redux Toolkit and React Redux.
- Create store using `configureStore`.
- Create slices using `createSlice`.
- Wrap app using `Provider`.
- Use hooks in components.

---

## 32. How do you reset Redux state on logout?

**Answer:**

When a user logs out, we usually need to clear sensitive data like user details, tokens, cart, permissions, and API cache.

One simple way is to create a `logout` reducer inside the auth slice and clear auth state. If we need to reset the complete Redux store, we can handle the logout action in the root reducer and return initial states.

**Example:**

```js
const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: null,
    isLoggedIn: false
  },
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isLoggedIn = true;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isLoggedIn = false;
    }
  }
});
```

**Key points:**

- Clear user data on logout.
- Clear token from state.
- Also remove token from localStorage if used.
- Reset sensitive slices if required.
- Redirect user to login page after logout.

---

## 33. Should we store JWT token in Redux?

**Answer:**

We can store JWT token in Redux, but we should understand the limitation. Redux state is stored in memory, so if the page is refreshed, the token will be lost unless it is also stored in localStorage, sessionStorage, or cookies.

For better security, many applications prefer storing tokens in HTTP-only cookies because JavaScript cannot directly access them, reducing XSS risk.

If we store token in Redux, we usually also persist it somewhere else and load it back when the app starts.

**Key points:**

- Redux state is lost on page refresh.
- Token can be stored in Redux for runtime access.
- localStorage is easy but vulnerable to XSS.
- HTTP-only cookies are more secure.
- Do not expose sensitive token unnecessarily.

---

## 34. What is Redux Persist?

**Answer:**

Redux Persist is a library used to save Redux state into storage like localStorage or sessionStorage.

Normally Redux state is lost when the page is refreshed. Redux Persist solves this by saving selected parts of the state and restoring them when the application loads again.

For example, we may persist auth state, theme, or cart data. But we should be careful not to persist sensitive data unnecessarily.

**Key points:**

- Redux Persist stores Redux state in browser storage.
- It keeps data after page refresh.
- Useful for auth, cart, and theme.
- We can choose which slices to persist.
- Avoid persisting sensitive data without security consideration.

---

## 35. What are common mistakes in Redux?

**Answer:**

Common Redux mistakes include using Redux for every small state, mutating state directly in traditional Redux, keeping too much unnecessary data in the store, not separating slices properly, and performing side effects inside reducers.

Redux should be used only for shared or important application state. Local UI state should remain inside components using `useState`.

Reducers should be pure and should not contain API calls, random values, or direct DOM manipulation.

**Key points:**

- Do not use Redux for every small state.
- Do not mutate state in traditional Redux.
- Do not perform API calls inside reducers.
- Do not store unnecessary temporary UI data.
- Keep slices clean and feature-based.

---

## 36. What kind of data should be stored in Redux?

**Answer:**

Redux should store data that is shared across multiple components or important for the application.

Examples include logged-in user details, authentication status, user roles, cart items, theme, language preference, notifications, and API response data used across many pages.

Data that belongs to only one component, like input text, modal open status, or dropdown state, can stay in local component state.

**Key points:**

- Store shared global data.
- Store auth and user data.
- Store cart and app settings.
- Store common API data.
- Keep local UI state inside components.

---

## 37. How do you explain Redux in simple words?

**Answer:**

In simple words, Redux is like a central storage box for the application.

Instead of every component maintaining and passing data separately, we keep important shared data in one store. Components can read data from that store and request updates by dispatching actions.

Redux makes the data flow clear: action tells what happened, reducer decides how state changes, and store keeps the updated data.

**Simple interview line:**

Redux is used to manage global state in a React application. It keeps the state in a central store and updates it in a predictable way using actions and reducers.

---

## 38. Give one real-time example where Redux is useful.

**Answer:**

A good real-time example is an e-commerce application.

In an e-commerce app, cart data is needed in many places. The product page needs to add items to cart, the header needs to show cart count, the cart page needs to show selected products, and the checkout page needs the final amount.

If we manage cart data using only props, it becomes difficult. With Redux, we can store cart items in a `cartSlice`. Any component can access cart data using `useSelector` and update it using `useDispatch`.

**Key points:**

- Cart data is shared across many components.
- Redux avoids prop drilling.
- Cart count updates automatically.
- Checkout can access same cart state.
- This makes the app easier to manage.

---

## 39. How do you remove an item from cart using Redux Toolkit?

**Answer:**

To remove an item from cart, we create a reducer inside the cart slice. The reducer receives the item ID as payload and filters out that item from the cart array.

**Example:**

```js
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: []
  },
  reducers: {
    addToCart: (state, action) => {
      state.cartItems.push(action.payload);
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        item => item.id !== action.payload
      );
    }
  }
});

export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
```

**Usage:**

```js
dispatch(removeFromCart(productId));
```

**Key points:**

- Pass item ID as payload.
- Use filter to remove item.
- Dispatch reducer action from component.
- Redux Toolkit handles immutability internally.
- UI updates when store changes.

---

## 40. How do you update quantity in cart using Redux Toolkit?

**Answer:**

To update quantity, we find the selected cart item by ID and update its quantity.

In Redux Toolkit, we can write direct-looking update logic because it uses Immer internally. This means it converts the changes into immutable updates safely.

**Example:**

```js
updateQuantity: (state, action) => {
  const { id, quantity } = action.payload;

  const item = state.cartItems.find(item => item.id === id);

  if (item) {
    item.quantity = quantity;
  }
}
```

**Usage:**

```js
dispatch(updateQuantity({ id: 1, quantity: 3 }));
```

**Key points:**

- Find item by ID.
- Update quantity.
- Use payload for required data.
- Redux Toolkit makes update simple.
- UI reflects updated quantity automatically.

---

## 41. How do you handle loading and error in Redux?

**Answer:**

Loading and error states are very important when working with API calls.

Before the API call starts, we set `loading` to true. If the API call is successful, we store the response data and set `loading` to false. If the API call fails, we store the error message and set `loading` to false.

This helps the UI show a loader, display data, or show an error message based on Redux state.

**Example state:**

```js
const initialState = {
  data: [],
  loading: false,
  error: null
};
```

**UI usage:**

```js
if (loading) return <p>Loading...</p>;
if (error) return <p>{error}</p>;
```

**Key points:**

- Loading is true during API call.
- Error stores failure message.
- Data stores successful response.
- UI conditionally renders based on state.
- Common pattern in async Redux.

---

## 42. What is the difference between reducers and extraReducers?

**Answer:**

In Redux Toolkit, `reducers` are used to define actions that belong to the same slice. These reducers automatically generate action creators.

`extraReducers` are used to handle actions created outside the slice. The most common example is handling actions from `createAsyncThunk`, like pending, fulfilled, and rejected.

**Key points:**

| reducers | extraReducers |
|---|---|
| Defines internal slice actions | Handles external actions |
| Auto-generates action creators | Does not generate action creators |
| Used for normal state updates | Used for async thunk actions |
| Example: addToCart | Example: fetchUsers.fulfilled |
| Simple reducer logic | Handles external action lifecycle |

---

## 43. What is combineReducers?

**Answer:**

`combineReducers` is a Redux function used to combine multiple reducers into one root reducer.

In older Redux, we used `combineReducers` manually. In Redux Toolkit, `configureStore` internally handles reducer combination when we pass multiple reducers in the reducer object.

For example, an app may have `authReducer`, `cartReducer`, and `productReducer`. Together they form the complete Redux state.

**Example:**

```js
const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    products: productReducer
  }
});
```

**Key points:**

- Combines multiple reducers.
- Each reducer manages one part of state.
- Helps organize large apps.
- Redux Toolkit handles this easily.
- State structure depends on reducer keys.

---

## 44. What is the difference between action and action creator?

**Answer:**

An action is the actual plain object that describes what happened. An action creator is a function that returns an action.

In Redux Toolkit, action creators are automatically generated by `createSlice`.

**Example action:**

```js
{
  type: "cart/addToCart",
  payload: product
}
```

**Example action creator:**

```js
addToCart(product)
```

**Key points:**

- Action is an object.
- Action creator is a function.
- Action creator returns action.
- Redux Toolkit auto-generates action creators.
- We dispatch action creators in components.

---

## 45. How do you explain Redux in a frontend developer interview?

**Answer:**

In an interview, I would explain Redux like this:

Redux is a state management library used mainly with React to manage global state. In React, passing data through props becomes difficult when many components need the same data. Redux solves this by storing shared data in a centralized store.

The main concepts are store, actions, reducers, and dispatch. Components read data using `useSelector` and update data by dispatching actions using `useDispatch`. In modern React applications, we use Redux Toolkit because it reduces boilerplate and makes Redux code cleaner.

A real example is an e-commerce cart, where cart data is needed in many components like header, product page, cart page, and checkout page.

**Strong final line:**

Redux gives a predictable data flow, improves maintainability in large applications, and makes debugging easier using Redux DevTools.
