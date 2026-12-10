import React from "react";
import { cloneElement } from "react";

const Loading = ({ loading, error, children }) => {
  if (loading) {
    if (React.isValidElement(children) && children.type === "button") {
      return cloneElement(children, { disabled: true }, "Loading...");
    }

    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return children;
};

export default Loading;
