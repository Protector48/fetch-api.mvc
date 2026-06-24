const API_URL = "https://jsonplaceholder.typicode.com";

export const UserModel = {
  // Obtener todos los usuarios
  async getUsers() {
    const response = await fetch(`${API_URL}/users`);

    if (!response.ok) {
      throw new Error("Error al obtener los usuarios");
    }

    return await response.json();
  },

  // Obtener usuario por ID
  async getUserById(id) {
    const response = await fetch(`${API_URL}/users/${id}`);

    if (!response.ok) {
      throw new Error("Usuario no encontrado");
    }

    return await response.json();
  },

  // Crear publicación
  async createPost(postData) {
    const response = await fetch(`${API_URL}/posts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(postData)
    });

    if (!response.ok) {
      throw new Error("Error al crear la publicación");
    }

    return await response.json();
  }
};