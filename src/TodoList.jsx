import Todo from "./Todo";
import { useContext } from "react";
import TodosContext from "./Contexts";

export default function TodoList() {
  const { todos, displayFinishedValue } = useContext(TodosContext);
  console.log(todos);
  const todosList = todos.map((todo) => {
    if (todo.finished == displayFinishedValue)
      return (
        <Todo
          key={todo.id}
          id={todo.id}
          title={todo.title}
          description={todo.description}
        ></Todo>
      );
  });

  return <div>{todosList}</div>;
}
