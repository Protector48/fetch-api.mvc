import { UserController } from "./controllers/userController.js";

// Botón listar usuarios
document.getElementById("btnListar").addEventListener("click", () => {
  UserController.listarUsuarios();
});

// Botón buscar usuario por ID
document.getElementById("btnBuscar").addEventListener("click", () => {
  const id = document.getElementById("userId").value;
  UserController.buscarUsuarioPorId(id);
});

// Formulario crear publicación
document.getElementById("postForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const body = document.getElementById("body").value;
  const userId = document.getElementById("userPostId").value;

  const postData = {
    title,
    body,
    userId: Number(userId)
  };

  UserController.crearPublicacion(postData);
});