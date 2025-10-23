import React from "react";
import DataFetcher from "./components/DataFetcher";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <h1>🌐 React Axios Demo</h1>
      <DataFetcher />
    </div>
  );
}