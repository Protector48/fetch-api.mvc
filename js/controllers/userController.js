import { UserModel } from "../models/userModel.js";
import { UserView } from "../views/userView.js";

export const UserController = {
  // Ejercicio 1: listar usuarios
  async listarUsuarios() {
    try {
      UserView.clear("tablaUsuarios");
      const users = await UserModel.getUsers();
      UserView.renderUsers(users);
    } catch (error) {
      UserView.renderError("tablaUsuarios", error.message);
    }
  },

  // Ejercicio 2: buscar usuario por ID
  async buscarUsuarioPorId(id) {
    try {
      UserView.clear("resultadoUsuario");

      // Validación del controlador
      if (!id || isNaN(id)) {
        throw new Error("Debe ingresar un ID numérico válido");
      }

      const user = await UserModel.getUserById(id);

      // Si la API devuelve vacío
      if (!user || !user.id) {
        throw new Error("No se encontró el usuario");
      }

      UserView.renderUser(user);
    } catch (error) {
      UserView.renderError("resultadoUsuario", error.message);
    }
  },

  // Ejercicio 3: crear publicación
  async crearPublicacion(postData) {
    try {
      UserView.clear("resultadoPost");

      if (!postData.title.trim() || !postData.body.trim() || !postData.userId) {
        throw new Error("Todos los campos son obligatorios");
      }

      const post = await UserModel.createPost(postData);
      UserView.renderPostResult(post);
    } catch (error) {
      UserView.renderError("resultadoPost", error.message);
    }
  }
};