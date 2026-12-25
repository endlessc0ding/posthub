import { createRoot } from "react-dom/client";
import { Counter } from "./widgets/Counter";
import "./app/styles/index.css";
createRoot(document.getElementById("root")!).render(<Counter />);
