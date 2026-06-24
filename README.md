# Vue Pokemon Pokedex

Esta es una aplicación interactiva para explorar el mundo Pokémon, gestionar tus favoritos y armar equipos (Aliados y Enemigos). El proyecto utiliza la PokeAPI para obtener información de los Pokémon y un sistema de autenticación personalizado.

## 🚀 Tecnologías Utilizadas

- **Core:** [Vue 3](https://vuejs.org/) (Composition API)
- **Tooling:** [Vite](https://vitejs.dev/)
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/) + [Naive UI](https://www.naiveui.com/)
- **Estado:** [Pinia](https://pinia.vuejs.org/) y State Providers personalizados
- **Navegación:** [Vue Router](https://router.vuejs.org/) con Navigation Guards
- **Formularios:** [Vee-Validate](https://vee-validate.logaretm.com/v4/) y [Yup](https://github.com/jquense/yup)
- **API:** [Axios](https://axios-http.com/)

## 🛠️ Requisitos Previos

Esta aplicación es **autónoma (Serverless Demo)**. No necesitas un backend externo para que funcione, ya que utiliza una "micro base de datos" local simulada:

- **Autenticación:** Los usuarios se guardan en el `localStorage` del navegador.
- **PokeAPI:** Los datos de los Pokémon se obtienen directamente de la API pública.

Es ideal para demostraciones educativas sin complicaciones de infraestructura.

## 📦 Instalación y Uso

1. **Instalar dependencias:**

   ```sh
   npm install
   ```

2. **Ejecutar en desarrollo:**

   ```sh
   npm run dev
   ```

3. **Construir para producción:**
   ```sh
   npm run build
   ```

## ✨ Características Principales

1. **Autenticación y Registro (Simulado):**
   - El sistema de autenticación utiliza una **"Micro BD"** basada en `localStorage`.
   - **Registro:** Al registrarte, los datos (nombre, email, password) se almacenan en la clave `mock_users_db`.
   - **Login:** Se validan las credenciales contra los datos locales. Si son correctas, se genera un Token de sesión ficticio.
   - **Persistencia:** Una vez iniciada la sesión, el estado del usuario persiste en el navegador. Si cierras la pestaña, mantendrás la sesión hasta que presiones "Logout".
   - **Protección de Rutas:** El proyecto usa `Navigation Guards` de Vue Router para impedir el acceso a la Pokedex si no se ha iniciado sesión previamente.
2. **Pokedex con Paginación:** Visualización de Pokémon con navegación por páginas.
3. **Favoritos:** Posibilidad de marcar Pokémon como favoritos (guardados en `localStorage`).
4. **Gestión de Equipos:**
   - **Equipo Aliado:** Agrega Pokémon a tu equipo de defensa.
   - **Equipo Enemigo:** Identifica a los Pokémon rivales.
   - _Nota:_ Un Pokémon solo puede pertenecer a un equipo a la vez. Al cambiar de equipo, se remueve del anterior automáticamente.
5. **Detalle de Pokémon:** Información específica sobre estadísticas, tipos, altura y peso.

## 📁 Estructura del Proyecto

- `src/domain`: Lógica de negocios (API, Entidades, Mappers, Stores).
- `src/ui`: Componentes visuales organizados por módulos (Auth, Card, Pokedex, Home).
- `src/shared`: Utilidades, constantes y componentes compartidos.
- `src/app.router.ts`: Configuración principal de rutas.
- `src/app.guard.ts`: Seguridad y protección de rutas.
