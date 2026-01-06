# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

---

## Backend (API)

Start the backend server:

> During development the frontend proxies API requests to the backend on port 5000. The frontend `package.json` contains `"proxy": "http://localhost:5000"` so start the backend first, then run the frontend (`npm start`). If the React dev server runs on a different port (e.g., 3001), open the printed Local URL in your browser.

- Copy `backend/.env.example` to `backend/.env` and fill your DB credentials.
- npm install inside the `backend` folder if needed.
- `npm run dev` to run the server with `nodemon` or `npm start` to run with node.

Endpoints (examples):

- POST `/api/signup` { username, email, password } -> { user }
- POST `/api/login` { email, password } -> { user }
- GET `/api/books` -> list books
- GET `/api/books/:id` -> book details
- POST `/api/books` { title, author, description, price } -> created book
- PUT `/api/books/:id` { title, author, description, price } -> updated book
- DELETE `/api/books/:id` -> { message: "Book deleted" }

Simple Orders API (easy testing):

- POST `/api/orders` { userId, items, total } -> creates an order (items is an array of { bookId, qty, price })
- GET `/api/orders?userId=NN` -> list orders for user NN
- GET `/api/orders/:id?userId=NN` -> get a single order (user must match)
- PUT `/api/orders/:id` { userId, status } -> update order status (processing|shipped|cancelled)
- DELETE `/api/orders/:id` { userId } -> delete if status is processing

Quick curl examples (replace values):

- Sign up:
  curl -X POST http://localhost:5000/api/signup -H "Content-Type: application/json" -d '{"username":"test","email":"test@example.com","password":"pass"}'

- Login:
  curl -X POST http://localhost:5000/api/login -H "Content-Type: application/json" -d '{"email":"test@example.com","password":"pass"}'

- Create order:
  curl -X POST http://localhost:5000/api/orders -H "Content-Type: application/json" -d '{"userId":1,"items":[{"bookId":1,"qty":1,"price":9.99}],"total":9.99}'

Note: For the course demo we use a simple userId-based flow (no tokens). This is easier to test but not secure for production.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
