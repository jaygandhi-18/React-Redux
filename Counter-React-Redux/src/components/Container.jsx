import React from "react";

function Container({ children }) {
  return (
    <div className="container-comps">
      <div className="card" style={{ width: "44rem" }}>
        <div className="card-body">{children}</div>
      </div>
    </div>
  );
}

export default Container;
