import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { Provider } from "react-redux";
import { store } from "./store/store.js";
import {IntroAnimation} from "./components/Layout/IntroAnimation.jsx";
createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <IntroAnimation/>
    <App />
  </Provider>
);
