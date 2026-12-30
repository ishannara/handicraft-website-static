import "./App.css";
import ErrorBoundary from "./errors/ErrorBoundary";
import RouteList from "./routes/Routelist";

function App() {
  return (
    <>
      <ErrorBoundary>
        <RouteList />
      </ErrorBoundary>
    </>
  );
}

export default App;
