import React, { useReducer } from "react";

const initialState = { name: "", age: "" };
const reducer = (state, action) => {
  return { ...state, [action.field]: action.value };
};

export default function UseReducer() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
        <h2>UseReducer</h2>
      <input
        placeholder="Name"
        value={state.name}
        onChange={(e) =>
          dispatch({ field: "name", value: e.target.value })
        }
      />
      <input
        placeholder="Age"
        value={state.age}
        onChange={(e) =>
          dispatch({ field: "age", value: e.target.value })
        }
      />
      <p>Name: {state.name}</p>
      <p>Age: {state.age}</p>
    </div>
  );
}
