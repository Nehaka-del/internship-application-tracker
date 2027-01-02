# Internship Application Tracker

A responsive frontend application for organizing internship applications and monitoring recruitment progress.

## Features

- Add and remove internship applications
- Update application status
- Dynamic statistics dashboard
- Browser-based persistent storage
- Responsive user interface

## Technologies

- HTML5
- CSS3
- JavaScript
- LocalStorage

## Run Locally

python -m http.server 8000

Open http://localhost:8000

## Roadmap

- [x] Application management
- [x] Dashboard statistics
- [x] LocalStorage integration
- [x] Search and filtering
- [x] Application deadlines
- [x] CSV export
- [x] Dark mode
- [x] GitHub Pages deployment

## Author

Neha K A
https://github.com/Nehaka-del




## Live Demo

https://nehaka-del.github.io/internship-application-tracker/

## Deployment

The application uses GitHub Actions for automatic validation
and deployment to GitHub Pages on every push to main.

## Docker Deployment

The application can run inside an Nginx-based Docker container.

### Build and Run

docker compose build
docker compose up -d

### Access Application

http://127.0.0.1:8080

### Health Verification

docker compose ps
curl -I http://127.0.0.1:8080

### Stop Application

docker compose down

The container includes a health check and binds to localhost.
