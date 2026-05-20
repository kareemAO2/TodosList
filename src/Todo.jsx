import { Button, Stack, Grid, Box } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useContext } from "react";
import TodosContext from "./Contexts";

export default function Todo({ title, description, id, finished }) {
  const { todos, setTodos, displayFinishedValue, setEditingTodo } =
    useContext(TodosContext);

  function handleDeleteBtn() {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function handleFinishBtn() {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, finished: true } : todo,
      ),
    );
  }

  function handleEditBtn() {
    setEditingTodo({ id, title, description, finished });
  }

  return (
    <Box
      id={id}
      sx={{
        marginTop: "10px",
        color: "black",
        backgroundColor: displayFinishedValue ? "#76ff03" : "#e0e0e0",
        boxShadow: "0 5px 10px 2px black",
        padding: "10px",
        borderRadius: "4px",
        transition: "background-color 0.5s ease-in-out",
      }}
    >
      <Grid
        container
        spacing={2}
        alignItems="center"
        justifyContent="space-between"
      >
        <Grid size={{ xs: 12, md: 6 }}>
          <Grid container spacing={1}>
            <Grid style={{ display: displayFinishedValue ? "none" : "block" }}>
              <Button onClick={handleEditBtn} variant="contained">
                Edit
              </Button>
            </Grid>
            <Grid style={{ display: displayFinishedValue ? "none" : "block" }}>
              <Button
                onClick={handleFinishBtn}
                variant="contained"
                color="success"
              >
                Finish
              </Button>
            </Grid>
            <Grid>
              <Button
                variant="contained"
                color="error"
                startIcon={<DeleteIcon />}
                onClick={handleDeleteBtn}
              >
                Delete
              </Button>
            </Grid>
          </Grid>
        </Grid>
        <Grid
          size={{ xs: 12, md: 6 }}
          sx={{ textAlign: { xs: "left", md: "right" } }}
        >
          <Stack>
            <div className="title" style={{ textAlign: "center" }}>
              <h3>{title}</h3>
            </div>
            <div className="description" style={{ textAlign: "center" }}>
              {description}
            </div>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
