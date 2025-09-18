//Archivo de servicio para manejar las operaciones relacionadas con las tareas
import { BASE_URL } from "../utils/urlBase";

//Variable para el nombre de usuario
const userName = "meir";

//-----------------------GETUSERTODO-----------------
//ToDo Service exporta una función asíncrona para obtener las tareas del usuario desde la API
export const getUserTodo = async (setTodos) => {
    //try catch para manejar errores
    try{
        //solicitud a API para obtener tareas
        const response = await fetch(`${BASE_URL}/users/${userName}`);
        if(!response.ok){
            throw new Error("Error",response.status);
        }
        const data = await response.json();
        setTodos(data.todos);
    }catch(error){
        console.error("Error al obtener las tareas:", error);
    }
};

//-----------------------GETALLUSERS-----------------
//getAllUsers Service exporta una función asíncrona para obtener todos los usuarios desde la API
export const getAllUsers = async (setUsersList) => {
    //try catch para manejar errores
    try{
        //solicitud a API para obtener todos los usuarios
        const response = await fetch(`${BASE_URL}/users`)
        if(!response.ok){
            throw new Error("Error",response.status);
        }
        const data = await response.json();
        setUsersList(data.users);
        return data;
    } catch(error){
        console.error("Error al obtener todas los usuarios:", error);
    }
};

//-----------------------POSTTASK-----------------
//postTask para crear una nueva tarea para el usuario
export const postTask = async (inputValue) => {
    //try catch para manejar errores
    try{
        //objeto taskToAdd con la nueva tarea y su estado de completado
        const taskToAdd = {
            label: inputValue,
            done: false
        };
        //solicitud fetch API con metodo POST, especificando el tipo de contenido JSON y enviando la nueva tarea en el body
        const response = await fetch(`${BASE_URL}/todos/${userName}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(taskToAdd)
        });
        const data = await response.json();
        return data;
    }catch(err){
        console.error(`Error al agregar la tarea al usuario ${userName}`, err);
    }
};

//-----------------------DELETETASK-----------------
//deleteTask para eliminar una tarea específica del usuario
export const deleteTask = async (idToDelete) => {
    //try catch para manejar errores
    try{
        //solicitud fetch API con metodo DELETE, especificando el tipo de contenido JSON y enviando el id de la tarea a eliminar en el body
        const response = await fetch(`${BASE_URL}/todos/${idToDelete}`, {
            method: "DELETE",
        });

        if(!response.ok){
            throw new Error(`Error al eliminar la tarea con id ${idToDelete}`, response.status);
        }
        console.log(`Tarea con id ${idToDelete} eliminada correctamente`);
        return true;
    }catch(err){
        console.error(`Error al eliminar la tarea con id ${idToDelete}:`, err);
        return false;
    }
};