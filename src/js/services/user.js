//Archivo de servicio para manejar las operaciones relacionadas con el usuario

import { BASE_URL } from "../utils/urlBase";

//addUser para registrar un nuevo usuario
export const addUser = async (userName) => {
    //try catch para manejar errores
  try {
    //solicitud fetch a API con metodo POST y especificando el tipo de contenido JSON y body vacio
    const response = await fetch(`${BASE_URL}/users/${userName}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({})
    });
    //si la respuesta no es ok, lanza un error
    if (!response.ok) {
        //lanza un error con el estado de la respuesta
        throw new Error("Error", response.status);
    }
    //convierte la respuesta a JSON y la retorna 
    const data = await response.json();
    return data;
  }
  //captura y maneja errores
    catch (err) {
    console.error(`Error al registrar el usuario: ${userName}`, err);
  }
};