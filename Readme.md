# ⚡ Fetch API + MVC Project

![Status](https://img.shields.io/badge/Status-Completado-success)
![JavaScript](https://img.shields.io/badge/JavaScript-Fetch%20API-yellow)
![Arquitectura](https://img.shields.io/badge/Arquitectura-MVC-blue)
![License](https://img.shields.io/badge/License-Educational-lightgrey)

---

## 📌 Descripción del proyecto

Este proyecto implementa ejercicios prácticos utilizando **Fetch API** bajo el patrón de arquitectura **Modelo - Vista - Controlador (MVC)**.

El objetivo es aprender a estructurar aplicaciones frontend de forma organizada, separando lógica de negocio, vista y control.

---

## 🧠 Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- JSONPlaceholder (API externa)

---

## 🏗️ Arquitectura MVC

El proyecto está dividido en:

- **📦 Modelo (Model):** Encargado de consumir la API con Fetch
- **🎮 Controlador (Controller):** Procesa datos y valida información
- **🖥️ Vista (View):** Renderiza la información en HTML

---

## 📚 Ejercicios desarrollados

---

### 👤 Ejercicio 1: Listar usuarios

- Consume la API:  
  `https://jsonplaceholder.typicode.com/users`

#### 🔹 Modelo:
Obtiene la lista de usuarios desde la API.

#### 🔹 Controlador:
Procesa la respuesta del servidor.

#### 🔹 Vista:
Muestra en una tabla:
- Nombre
- Correo
- Ciudad

---

### 🔎 Ejercicio 2: Buscar usuario por ID

#### 🔹 Modelo:
Consulta un usuario específico por ID.

#### 🔹 Controlador:
Valida que el ID sea numérico.

#### 🔹 Vista:
Muestra los datos del usuario encontrado.

---

### 📝 Ejercicio 3: Crear publicación (POST)

#### 🔹 Modelo:
Realiza una petición POST usando Fetch API.

#### 🔹 Controlador:
Recibe los datos del formulario.

#### 🔹 Vista:
Muestra mensaje de éxito con respuesta del servidor.

---
