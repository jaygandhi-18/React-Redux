import React from "react";

function Header() {
  return (
    <>
      <div className="px-4 text-center" bis_skin_checked="1">
        <img
          className="d-block mx-auto mb-4"
          src=".\public\favicon.png"
          alt=""
          width="72"
          height="57"
        />
        <h1 className="display-5 fw-bold text-body-emphasis">COUNTER</h1>
      </div>
    </>
  );
}

export default Header;
