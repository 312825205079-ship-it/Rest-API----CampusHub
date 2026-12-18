# CampusHub T4 — REST API and live updates

Independent project for the T4 assignment. This demonstration belongs alongside the other five task repositories and the complete CampusHub project.

## Run locally

Install Node.js 20 or newer, then run

    npm install
    npm test
    npm start

Open http://localhost:3000.

## Demonstration

Add a task in one browser tab and observe it appear in another after the next refresh. Toggle completion to send a PATCH request.

## Implementation

server.js implements GET, POST and PATCH /api/tasks. public/app.js handles loading, errors and polling every five seconds. lib/http.js serves the app.

## Build

Run npm run build to create dist/. Run npm run start:production to serve the built assets with the task server.

## Scope and limitations

The demo server keeps tasks in memory and loses them on restart.

GitHub Actions runs the tests and build on pushes. The source is independent of the other task repositories.
