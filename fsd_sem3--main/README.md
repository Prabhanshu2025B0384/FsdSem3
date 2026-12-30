# Full Stack Development — Semester 3

A clean, beginner-friendly repository containing Node.js, Express.js, GraphQL, MongoDB, HTML, CSS, JavaScript, and Tailwind CSS laboratory experiments, assignments, and coursework projects.

## Technologies Used

- **Runtime & Backend:** Node.js, Express.js, built-in `http`, `fs`, `path`, `events`, `crypto`
- **APIs:** REST APIs, GraphQL (`graphql`, `express-graphql`)
- **Database:** MongoDB & Mongoose
- **Frontend:** HTML5, CSS3, Vanilla JavaScript, Tailwind CSS, React (Vite) in Experiment 12
- **Containerisation:** Docker & Docker Compose (Experiments 11 & 12)

## Folder Structure

```text
fsd_sem3--main/
├── experiments/
│   ├── experiment-01-events/
│   ├── experiment-02-file-system/
│   ├── experiment-03-http-server/
│   ├── experiment-04-basic-graphql/
│   ├── experiment-05-http-methods/
│   ├── experiment-06-static-html-server/
│   ├── experiment-07-mongodb-setup/
│   ├── experiment-08-mongodb-crud/
│   ├── experiment-09-student-rest-api/
│   ├── experiment-10-github-preparation/
│   ├── experiment-11-dockerize-node-mongo/
│   └── experiment-12-sms-react-express-mongo/
├── assignments/
│   ├── assignment-01-product-management/
│   ├── assignment-02-library-management/
│   ├── assignment-03-custom-http-server/
│   ├── assignment-04-railway-graphql/
│   └── assignment-05-student-records/
├── fsd_project/
├── HTML/
├── css/
├── js/
├── Tailwind_css/
├── fsd_certificate.pdf
├── .gitignore
└── README.md
```

## Laboratory Experiments

| # | Folder | Topic | Dependencies |
|:-:|--------|-------|--------------|
| 1 | `experiments/experiment-01-events` | Custom `EventEmitter`, DOM-like events, Event Loop | None |
| 2 | `experiments/experiment-02-file-system` | File CRUD operations using `fs` | None |
| 3 | `experiments/experiment-03-http-server` | Basic HTTP server (`http.createServer()`) | None |
| 4 | `experiments/experiment-04-basic-graphql` | Basic GraphQL API (`express-graphql`) | `npm install` |
| 5 | `experiments/experiment-05-http-methods` | `GET`, `POST`, `PUT`, `DELETE` routes | None |
| 6 | `experiments/experiment-06-static-html-server` | Express server serving HTML files via `fs` | `npm install` |
| 7 | `experiments/experiment-07-mongodb-setup` | MongoDB `studentDB` & `students` setup | `mongosh` |
| 8 | `experiments/experiment-08-mongodb-crud` | MongoDB CRUD queries (`$gt`, `$set`, delete) | `mongosh` |
| 9 | `experiments/experiment-09-student-rest-api` | Student REST API with Express & MongoDB | `npm install` + MongoDB |
| 10 | `experiments/experiment-10-github-preparation` | GitHub repository preparation guide | Git |
| 11 | `experiments/experiment-11-dockerize-node-mongo` | Dockerize Node.js + MongoDB app | Docker |
| 12 | `experiments/experiment-12-sms-react-express-mongo` | Student Management System (React + Express + MongoDB) | Docker / Node + MongoDB |

## Assignments

| # | Folder | Topic | Dependencies |
|:-:|--------|-------|--------------|
| 1 | `assignments/assignment-01-product-management` | Product Management REST API | `npm install` |
| 2 | `assignments/assignment-02-library-management` | Library Management System (Web UI + Express API) | `npm install` |
| 3 | `assignments/assignment-03-custom-http-server` | Static File & Custom Header Server (`http`) | None |
| 4 | `assignments/assignment-04-railway-graphql` | Railway Ticket Booking GraphQL API | `npm install` |
| 5 | `assignments/assignment-05-student-records` | Student Records REST API with MongoDB & Mongoose | `npm install` + MongoDB |

## Existing Projects & Coursework

- **`fsd_project/`** — *StudyFlow*: Student Time Management System built with pure Node.js (`http`, `fs`, `path`, `crypto`) and a responsive HTML/CSS/JS frontend. Run with `node fsd_project/server.js`.
- **`HTML/`, `css/`, `js/`, `Tailwind_css/`** — Lecture exercises and mini-projects from Semester 3.

## How to Run

### Projects without external dependencies
```bash
node experiments/experiment-01-events/1_custom_event_emitter.js
node experiments/experiment-02-file-system/fs_crud.js
node experiments/experiment-03-http-server/server.js
node experiments/experiment-05-http-methods/server.js
node assignments/assignment-03-custom-http-server/server.js
node fsd_project/server.js
```

### Projects with npm dependencies
```bash
cd <project-folder>
npm install
npm start
```

### MongoDB setup (Experiments 7–9 & Assignment 5)
Ensure MongoDB is running locally or configure MongoDB Atlas:
1. Copy `.env.example` to `.env` inside the project folder.
2. Set `MONGO_URI` and `PORT`.
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/studentDB
   ```
3. Never commit `.env` files with credentials to GitHub.
