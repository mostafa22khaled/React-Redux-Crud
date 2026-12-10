# React Redux CRUD

A simple blog-style CRUD application for creating, viewing, editing, and deleting posts. The frontend is built with React and Redux Toolkit, and uses a local JSON Server as its REST API.

## Features

- View the list of posts on the home page.
- Open a post's details by selecting its title.
- Create posts with Formik form state and required-field validation.
- Edit existing posts with Formik and return to the home page after saving.
- Delete posts after confirming the action.
- Show loading and error states while communicating with the API.
- Use React Router for page navigation and route parameters.

## Tech Stack

- React 18
- Redux Toolkit and React Redux
- React Router
- Formik
- Bootstrap and React Bootstrap
- JSON Server

## Project Structure

```text
React-Redux-Crud-Fixed/
  src/
    components/     Shared UI components
    hooks/          Post detail data hook
    Pages/          Home, add, edit, and details pages
    state/          Redux store, post thunks, and auth state

../Json-Server/
  React-Redux-Crud-Fixed-Server/
    db.json         Local posts database
```

## Run Locally

You need Node.js and npm installed. Start the API and frontend in separate terminals.

### 1. Start the JSON Server

From the project directory:

```bash
cd ../Json-Server/React-Redux-Crud-Fixed-Server
npm install
npm start
```

The API runs at `http://localhost:8000`. The app uses the `http://localhost:8000/posts` endpoint.

### 2. Start the React app

In another terminal, from the project directory:

```bash
npm install
npm start
```

Open `http://localhost:3000` in your browser.

## Routes

| Route | Description |
| --- | --- |
| `/` | List all posts |
| `/post/add` | Create a post |
| `/post/:id` | View a post's details |
| `/post/:id/edit` | Edit a post |

## Post Data

Posts are stored in the JSON Server `posts` collection. Each post has an `id`, `title`, and `body`:

```json
{
  "posts": [
    {
      "id": "1",
      "title": "Welcome to the blog",
      "body": "This is a sample post."
    }
  ]
}
```

## Available Frontend Scripts

- `npm start` — start the development server.
- `npm test` — run tests in watch mode.
- `npm run build` — create an optimized production build.

## Notes

The login navigation item is currently a placeholder. The project includes Redux auth state and a route guard, but does not yet implement a complete login flow.
