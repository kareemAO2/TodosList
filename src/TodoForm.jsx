import { TextField, Button, Grid, Stack } from "@mui/material";
import { useState, useEffect, useContext } from "react";
import TodosContext from "./Contexts";
import { v4 as uuidv4 } from "uuid";

export default function TodoForm() {
  const [todoFormValue, setTodoFormValue] = useState({
    title: "",
    description: "",
  });
  const { todos, setTodos, editingTodo, setEditingTodo } =
    useContext(TodosContext);

  // Automatically populate form fields when editingTodo changes
  useEffect(() => {
    if (editingTodo) {
      setTodoFormValue({
        title: editingTodo.title,
        description: editingTodo.description,
      });
    } else {
      setTodoFormValue({ title: "", description: "" });
    }
  }, [editingTodo]);

  function handleSaveBtn() {
    if (editingTodo) {
      // UPDATE existing todo
      const updatedTodos = todos.map((todo) =>
        todo.id === editingTodo.id
          ? {
              ...todo,
              title: todoFormValue.title,
              description: todoFormValue.description,
            }
          : todo,
      );
      setTodos(updatedTodos);
      setEditingTodo(null); // Clear editing state
    } else {
      // ADD brand new todo
      const newTodo = {
        id: uuidv4(),
        title: todoFormValue.title,
        description: todoFormValue.description,
        finished: false,
      };
      setTodos([...todos, newTodo]);
    }
    setTodoFormValue({ title: "", description: "" });
  }

  return (
    <>
      <Grid
        container
        spacing={2}
        alignItems="center"
        sx={{ marginTop: "10px", padding: "0" }}
      >
        <Grid size={{ xs: 9, sm: 10 }}>
          <Stack spacing={1}>
            <TextField
              label="Title"
              variant="standard"
              fullWidth
              value={todoFormValue.title}
              onChange={(e) =>
                setTodoFormValue({ ...todoFormValue, title: e.target.value })
              }
            />
            <TextField
              label="Description"
              variant="standard"
              fullWidth
              value={todoFormValue.description}
              onChange={(e) =>
                setTodoFormValue({
                  ...todoFormValue,
                  description: e.target.value,
                })
              }
            />
          </Stack>
        </Grid>

        <Grid
          size={{ xs: 3, sm: 2 }}
          style={{ display: "flex", alignItems: "center" }}
        >
          <Button variant="outlined" fullWidth onClick={handleSaveBtn}>
            {editingTodo ? "SAVE" : "ADD"}
          </Button>
        </Grid>
      </Grid>
    </>
  );
}
