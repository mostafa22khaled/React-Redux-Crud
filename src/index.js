import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";

import RouteLayout from "./Pages/RouteLayout";



import ErrorPage from "./Pages/ErrorPage";
import { Provider } from "react-redux";
import store from "./state";
import WithGuard from "./components/WithGuard";

const AddPost=React.lazy(()=>import("./Pages/AddPost"));
const EditPost=React.lazy(()=>import("./Pages/EditPost"));
const Details=React.lazy(()=>import("./Pages/Details"));
const Index=React.lazy(()=>import("./Pages/Index"));

const postParamHandler =({ params }) => {
          if (isNaN(params.id)) {
            throw new Response("Not Found", { status: 404 });
          }
        }
const router = createBrowserRouter([
  {
    path: "/",
    element: <RouteLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Index /> },
      { path: "post", element: <Index /> },
      { path: "post/add", element: <WithGuard>
        <Suspense fallback="Loading...">
          <AddPost />
        </Suspense>
      </WithGuard> },
      { path: "post/:id/edit", element: <WithGuard><EditPost /></WithGuard>, loader: postParamHandler },
      {
        path: "post/:id",
        element: <WithGuard>
          <Suspense fallback="Loading...">
            <Details />
          </Suspense>
        </WithGuard>,
        loader: postParamHandler,
      },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>,
);
