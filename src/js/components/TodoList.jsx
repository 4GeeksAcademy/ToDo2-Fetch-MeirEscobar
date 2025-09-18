import React, {useState, useEffect} from 'react';
import { getAllUsers, getUserTodo, postTask, deleteTask } from '../services/todo.js';
import { addUser } from '../services/user.js';


const ToDo = () => {
  //Variable para el nombre de usuario
  const userName = "meir";

  //usestate valor de usuarios
  const [usersList, setUsersList] = useState([])

  //usestate valor de input
  const [task, setTask] = useState('');

  //usestate valor de lista
  const [todos, setTodos] = useState([])

    //useeffect para obtener usuarios al cargar el componente
  useEffect(() => {
    getAllUsers(setUsersList);
  }, []);

  //useeffect para obtener tareas del usuario al cargar el componente
  useEffect(() => {
    if (usersList && usersList.length > 0) {
      const userExists = usersList.some((user) => user.name === userName);
      //si el usuario existe, obtener sus tareas
      if (userExists===true) {
        getUserTodo(setTodos);
      } else {
        //si no existe, crear el usuario y luego obtener sus tareas
        addUser(userName)
        getUserTodo(setTodos);
      }
    }
  }, [usersList]);

  //funcion string de input
  const handleOnChange = (e) => {
    setTask(e.target.value)
  }

  //Añadir el Valor de input a la lista todos y reiniciar el Valor de input.
  const handleOnClick = async() => {
    await postTask(task);
    setTask("");
    await getUserTodo(setTodos);
  }

  //Borrar el contenido de Index y actualizar todos.
  const handleDelete = async (idToDelete) => {
    const taskDeleted = await deleteTask(idToDelete);
    if (taskDeleted) {
      getUserTodo(setTodos);
    }
  }

  //Escucha Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter"){
      e.preventDefault()
      handleOnClick();
    }
  };

  return (
    <div className='container'>
      <h2>To do</h2>
      <div className='container-input'>
        <input type="text" value={task} onChange={handleOnChange} onKeyDown={handleKeyDown}/>
        <button className='btn-add' onClick={handleOnClick}>Add</button>
      </div>
      <ul>
        {
          todos && todos.length > 0 ? todos.map((task) => {
            return (
              <li key={task.id}>
                {task.label} <button className='btn-delete' onClick={() => { handleDelete(task.id) }}>Delete</button>
              </li>
            )
          })
            :
            <p>No hay tareas aún</p>
        }
      </ul>
    </div>
  )
}

function App() {
    return (
        <div className='App'>
            <ToDo />
        </div>
    );
}

export default App;