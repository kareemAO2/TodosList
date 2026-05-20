import "./App.css";
import Header from "./Header";
import TodoList from "./TodoList";
import TodosContext from "./Contexts";
import { v4 as uuidv4 } from "uuid";
import TodoForm from "./TodoForm";
import { useState } from "react";
import { Button, Grid } from "@mui/material";

function App() {
  const [todos, setTodos] = useState([
    {
      id: uuidv4(),
      title: "Todo 1",
      description: "Finish react course",
      finished: false,
    },
  ]);
  const [displayFinishedValue, setDisplayFinished] = useState(false);

  // Track the todo currently being edited (null if none)
  const [editingTodo, setEditingTodo] = useState(null);

  return (
    <div
      className="todo-card"
      style={{
        backgroundColor: "white",
        width: "50%",
        padding: "10px",
        boxShadow: "0 5px 10px 2px black",
        borderRadius: "5px",
        margin: "0 auto",
      }}
    >
      <Header />
      <hr />

      <Grid
        container
        spacing={1}
        style={{ display: "flex", justifyContent: "center", marginTop: "5px" }}
      >
        <Grid>
          <Button
            onClick={() => setDisplayFinished(true)}
            variant={displayFinishedValue ? "outlined" : "contained"}
            color="success"
          >
            Finished todos
          </Button>
        </Grid>
        <Grid>
          <Button
            onClick={() => setDisplayFinished(false)}
            variant={!displayFinishedValue ? "outlined" : "contained"}
          >
            Unfinished todos
          </Button>
        </Grid>
      </Grid>

      {/* We pass setEditingTodo through context so Todo.jsx can trigger it */}
      <TodosContext.Provider
        value={{
          todos,
          setTodos,
          displayFinishedValue,
          setEditingTodo,
          editingTodo,
        }}
      >
        <TodoList />
        <hr style={{ marginTop: "15px" }} />
        <TodoForm />
      </TodosContext.Provider>
    </div>
  );
}

export default App;
