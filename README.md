# Pipeline Status Board

Lightweight static HTML/CSS/JS status page packaged with `nginx:alpine` for a Jenkins + Docker + AWS EC2 lab.

## Lab Configuration

- **Container `APP_PORT`:** `80`
- **Default branch:** `main`
- **EC2 host ports:** `8097` (test) and `8098` (live)

## Push to a Public GitHub Repository

Initialize the repository on branch `main`, commit the files, and push to your public GitHub repo:

```bash
git init
git branch -M main
git add .
git commit -m "Initial commit: pipeline status board"
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```
