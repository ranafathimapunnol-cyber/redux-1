import React from "react";
import ReactDOM from "react-dom/client"; // Updated import for React 18
import App from "./App";

import { Provider } from "react-redux"; // Importing Provider to connect Redux store to React
import store from "./store"; // Importing the Redux store we created in store.js

const root = ReactDOM.createRoot(document.getElementById("root")); // Using createRoot for React 18, which is the new way to render the app

root.render(
  <Provider store={store}>
    <App />
  </Provider>
);