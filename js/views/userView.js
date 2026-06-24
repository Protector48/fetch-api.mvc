export const UserView = {
  // Mostrar tabla de usuarios
  renderUsers(users) {
    const tablaUsuarios = document.getElementById("tablaUsuarios");

    let html = `
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Ciudad</th>
          </tr>
        </thead>
        <tbody>
    `;

    users.forEach(user => {
      html += `
        <tr>
          <td>${user.id}</td>
          <td>${user.name}</td>
          <td>${user.email}</td>
          <td>${user.address.city}</td>
        </tr>
      `;
    });

    html += `
        </tbody>
      </table>
    `;

    tablaUsuarios.innerHTML = html;
  },

  // Mostrar un usuario por ID
  renderUser(user) {
    const resultadoUsuario = document.getElementById("resultadoUsuario");

    resultadoUsuario.innerHTML = `
      <div class="usuario-card">
        <p><strong>ID:</strong> ${user.id}</p>
        <p><strong>Nombre:</strong> ${user.name}</p>
        <p><strong>Usuario:</strong> ${user.username}</p>
        <p><strong>Correo:</strong> ${user.email}</p>
        <p><strong>Teléfono:</strong> ${user.phone}</p>
        <p><strong>Ciudad:</strong> ${user.address.city}</p>
        <p><strong>Empresa:</strong> ${user.company.name}</p>
      </div>
    `;
  },

  // Mostrar resultado del POST
  renderPostResult(post) {
    const resultadoPost = document.getElementById("resultadoPost");

    resultadoPost.innerHTML = `
      <div class="mensaje exito">
        <h3>Publicación creada con éxito</h3>
        <p><strong>ID generado:</strong> ${post.id}</p>
        <p><strong>Título:</strong> ${post.title}</p>
        <p><strong>Contenido:</strong> ${post.body}</p>
        <p><strong>User ID:</strong> ${post.userId}</p>
      </div>
    `;
  },

  // Mostrar errores
  renderError(elementId, mensaje) {
    const elemento = document.getElementById(elementId);

    elemento.innerHTML = `
      <div class="mensaje error">
        ${mensaje}
      </div>
    `;
  },

  // Limpiar contenedores
  clear(elementId) {
    document.getElementById(elementId).innerHTML = "";
  }
};