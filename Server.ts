import express, { Express, Request, Response } from "express";


const app: Express = express();
const port = 4001;



interface Todo{
  id: number,
  title: string,
  data: string,
  startDate: string,
  endDate: string,
}

let todos:Todo[] = []

app.get("/", (req:Request, res: Response) => {
  res.status(200).json({message: "Gotten all todo successfully", todos})
})


app.post("/create-todo", (req: Request, res: Response) => {
  const {title, data, startDate, endDate} = req.body

  if (title && data && startDate && endDate) {
    todos.push({id: todos.length + 1, title, data, startDate, endDate})
    res.status(200).json({message: "Created Successfully", todos: {title, data, startDate, endDate}})
  } else {
    let theMessage = "Fill in all inputs";
    if (!title) theMessage = "Title is required";
    if (!data) theMessage = "Data is required";
    if (!startDate) theMessage = "StartData is required";
    if (!endDate) theMessage = "EndDate is required";
    res.status(400).json({message: theMessage})
  }
})

app.get("/get-one:id", (req: Request, res: Response) => {
  const { id } = req.params

  const getOneTodo = todos.find((e: any) => e.id === id)

  if (!getOneTodo) {
    res.status(404).json({message: "No todo on this part"})
  } else {
    res.status(200).json({message: "Gotten the todo", todos: getOneTodo})
  }
})


app.patch("/update-todo/:id", (req: Request, res: Response) => {
  const { id } = req.params

    const getTodosIndex = todos.find((e: any) => e.id === id)

    if (getTodosIndex) {
      const {title, data, startDate, endDate}:Partial<Todo> = req.body

       if (title) getTodosIndex.title = title;
       if (data) getTodosIndex.data = data;
       if (startDate) getTodosIndex.startDate = startDate;
       if (endDate) getTodosIndex.endDate = endDate;

       res.status(200).json({message: "Todo successfully updated"})
    } else {
      res.status(404).json({message: "Todo not Found"})
    }

   
})


app.delete("/:id", (req: Request, res: Response) => {
  const { id } = req.params

  const initialLength = todos.length

  todos = todos.filter((e: any) => e.id === id)

  if (todos.length < initialLength) {
    res.status(200).json({message: "Todo successfully deleted"})
  } else {
    res.status(404).json({message: "Todo not Found"})
  }
})

app.delete("/:delete-all", (req: Request, res: Response) => {
  todos = []
  res.status(200).json({message: "Todos deleted successfully"})

});

app.listen(port, () => {
  console.log(`Server is listening to http://localhost:${port}`);
});