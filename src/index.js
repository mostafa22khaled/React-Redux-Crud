import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";

import RouteLayout from "./Pages/RouteLayout";
import AddPost from "./Pages/AddPost";
import EditPost from "./Pages/EditPost";
import Details from "./Pages/Details";
import Index from "./Pages/Index";
import ErrorPage from "./Pages/ErrorPage";
import { Provider } from "react-redux";
import store from "./state";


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
      { path: "post/add", element: <AddPost /> },
      { path: "post/:id/edit", element: <EditPost /> ,loader: postParamHandler},
      {
        path: "post/:id",
        element: <Details />,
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
