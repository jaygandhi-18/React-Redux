import React, { useRef } from "react";
import { useDispatch } from "react-redux";
import { counterAction } from "../store/counter";
import { privacyAction } from "../store/privacy";

function Controls() {
  const dispatch = useDispatch();
  const inputElement = useRef();

  const handleIncrement = () => {
    dispatch(counterAction.increment());
  };
  const handleDecrement = () => {
    dispatch(counterAction.decrement());
  };
  const handleClear = () => {
    dispatch(counterAction.clear());
  };

  const handleAdd = () => {
    dispatch(counterAction.add({ num: inputElement.current.value }));
    inputElement.current.value = "";
  };

  const handleSubtract = () => {
    dispatch(counterAction.subtract({ num: inputElement.current.value }));
    inputElement.current.value = "";
  };

  const handlePrivacyToggle = () => {
    dispatch(privacyAction.privacyToggle());
  };

  return (
    <>
      <div
        className="d-grid gap-2 d-sm-flex justify-content-sm-center"
        bis_skin_checked="1">
        <button
          type="button"
          className="btn btn-success btn-lg px-4 gap-3"
          onClick={handleIncrement}>
          +1
        </button>
        <button
          type="button"
          className="btn btn-danger btn-lg px-4 gap-3"
          onClick={handleDecrement}>
          -1
        </button>
        <button
          type="button"
          className="btn btn-danger btn-lg px-4 gap-3"
          onClick={handleClear}>
          Clear
        </button>
      </div>

      <div
        className="d-grid gap-2 d-sm-flex justify-content-sm-center add-controls"
        bis_skin_checked="1">
        <input type="text" className="input-text-controls" ref={inputElement} />

        <button
          type="button"
          className="btn btn-success btn-lg px-4 gap-3"
          onClick={handleAdd}>
          Add
        </button>
        <button
          type="button"
          className="btn btn-danger btn-lg px-4 gap-3"
          onClick={handleSubtract}>
          Subtract
        </button>
      </div>

      <div
        className="d-grid gap-2 d-sm-flex justify-content-sm-center add-controls"
        bis_skin_checked="1">
        <button
          type="button"
          className="btn btn-warning btn-lg px-4 gap-3"
          onClick={handlePrivacyToggle}>
          Privecy Toggle
        </button>
      </div>
    </>
  );
}

export default Controls;
