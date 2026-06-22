import { Provider } from "react-redux";
import store from "./store/store";
import Home from "./pages/home";
import Login from "./pages/login";
import SignUp from "./pages/signUp";
import { Routes, Route } from "react-router";
import {
  basketRoute,
  homeRoute,
  loginRoute,
  signUpRoute,
} from "./constant/routes";
import Basket from "./pages/basket";
import { Toaster } from "react-hot-toast";
import { STORAGELOGIN } from "./constant";

function App() {
  return (
    <div>
      <Provider store={store}>
        <Routes>
          <Route path={homeRoute} element={<Home />} />
          <Route path={loginRoute} element={<Login />} />
          <Route path={signUpRoute} element={<SignUp />} />

          <Route
            path={basketRoute}
            element={
              JSON.parse(localStorage.getItem(STORAGELOGIN) || "false") ? (
                <Basket />
              ) : (
                <Login />
              )
            }
          />
        </Routes>
      </Provider>
      <Toaster />
    </div>
  );
}

export default App;
