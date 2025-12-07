import { useReducer } from "react";
import { formReducer, initialState } from "./Reducer/formReducer";
import { GenericInput } from "./components/GenricInput";
import React from "react";
import "./App.css";

function App() {
  const [state, dispatch] = useReducer(formReducer, initialState);

  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!state.name || !isValidEmail(state.email)) {
      alert("Please enter valid name and email.");
      return;
    }
    alert("Form submitted!");
  };

  return (
    <div className="page">
      <div className="App">
        <div style={{ padding: "2rem" }}>
          <h2>TypeScript + useReducer Form</h2>
          <form onSubmit={handleSubmit}>
            <GenericInput
              label="Name"
              value={state.name}
              onChange={(val) => dispatch({ type: "update_name", payload: val })}
            />
            <GenericInput
              label="Email"
              value={state.email}
              onChange={(val) => dispatch({ type: "update_email", payload: val })}
            />
            <button type="submit">Submit</button>
            <button type="button" onClick={() => dispatch({ type: "reset" })}>
              Reset
            </button>
          </form>

          <div style={{ marginTop: "2rem" }}>
            <h3>Live Preview</h3>
            <p><strong>Name:</strong> {state.name}</p>
            <p><strong>Email:</strong> {state.email}</p>
          </div>
        </div>
      </div>
      <div className="footer">
        <p>© 2023 Form Reducer Example</p>
      </div>
    </div>
  );
}

export default App;