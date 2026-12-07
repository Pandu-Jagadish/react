import { createRoot } from "react-dom/client";
import Counter from "./Counter";
import Form from "./Form";
import TrafficLight from "./TrafficLight";
import Todo from "./Todo";
import SearchBox from "./SearchBox";
import NotesApp from "./NotesApp";
import ExpenseTracker from "./ExpenseTracker";

createRoot(document.getElementById("saleema")).render(
  <>
    <ExpenseTracker />
  </>,
);
