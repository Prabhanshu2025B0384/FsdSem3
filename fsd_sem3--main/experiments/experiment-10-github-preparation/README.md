# Experiment 10: GitHub Repository Preparation

The MongoDB + Express project in [`../experiment-09-student-rest-api`](../experiment-09-student-rest-api) follows clean GitHub repository practices:

- Modular folder structure (`config/`, `models/`, `controllers/`, `routes/`, `server.js`)
- `.gitignore` excluding `node_modules/`, `.env`, and log files
- `.env.example` template for environment variables with no exposed credentials
- Clear `README.md` with setup instructions and API routes

## Git Commands

```bash
git init
git add .
git commit -m "Add Express + MongoDB Student REST API"
git branch -M main
git remote add origin https://github.com/Prabhanshu2025B0384/FsdSem3.git
git push -u origin main
```
