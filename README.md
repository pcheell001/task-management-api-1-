# Report
## Laboratory Work No. 3. API Documentation with OpenAPI and Zudoku

**Author:** Artem Kozhadiei (pcheell001), Master's student, Software Engineering, Zaporizhzhia National University (ZNU)
**Variant (domain):** Task management system — entities **Task**, **Project**
**SDK generation language:** Python
**Date:** 29 December 2026

---

## 1. Objective
Master the OpenAPI specification and apply it to generate SDK clients; integrate an OpenAPI document into a project to build interactive documentation using Zudoku; deploy the documentation to GitHub Pages.

## 2. REST API Design

### 2.1. Domain Entities
| Entity | Fields |
|---|---|
| **Project** | `id`, `name`, `description`, `createdAt` |
| **Task** | `id`, `projectId`, `title`, `status` (todo / in_progress / done), `priority` (low / medium / high), `createdAt` |

### 2.2. Endpoint Table (CRUD Operations)
| Method | Path | Operation | Success | Errors |
|---|---|---|---|---|
| POST | `/projects` | Create a project | 201 | 400, 401 |
| GET | `/projects` | List projects | 200 | 401 |
| GET | `/projects/{id}` | Get project by id | 200 | 404 |
| PUT | `/projects/{id}` | Update project | 200 | 404 |
| DELETE | `/projects/{id}` | Delete project | 204 | 404 |
| POST | `/tasks` | Create a task | 201 | 400, 401 |
| GET | `/tasks` | List tasks (filter `?status=`) | 200 | 401 |
| GET | `/tasks/{id}` | Get task by id | 200 | 404 |
| PUT | `/tasks/{id}` | Update task | 200 | 404 |
| DELETE | `/tasks/{id}` | Delete task | 204 | 404 |

### 2.3. Request Parameters
- **Path parameter** `id` (integer, required) — entity identifier;
- **Query parameter** `status` (enum: `todo`, `in_progress`, `done`) — filters the task list;
- **Request body** (JSON): `ProjectCreate {name*, description}`, `TaskCreate {projectId*, title*, status, priority}`.

### 2.4. Authorization
JWT Bearer token: `components.securitySchemes.BearerAuth` (type: `http`, scheme: `bearer`, bearerFormat: `JWT`). Every request carries the header `Authorization: Bearer <token>`. Without a token the API returns `401 Unauthorized`.

### 2.5. Examples
Request: `POST /tasks`
```json
{ "projectId": 1, "title": "Write OpenAPI spec", "priority": "high" }
```
Response `201`:
```json
{ "id": 10, "projectId": 1, "title": "Write OpenAPI spec",
  "status": "todo", "priority": "high", "createdAt": "2026-12-28T12:00:00Z" }
```

## 3. OpenAPI Specification
Created the file **`openapi.yaml`** (OpenAPI **3.0.3**, YAML). Validated in the online **Swagger Editor** (editor.swagger.io) — no errors; the endpoints render as interactive documentation.

Specification fragment:
```yaml
openapi: 3.0.3
info:
  title: Task Management API
  version: 1.0.0
security:
  - BearerAuth: []
paths:
  /tasks:
    post:
      summary: Create a task
      requestBody:
        content:
          application/json:
            schema: { $ref: '#/components/schemas/TaskCreate' }
      responses:
        '201': { description: Created }
        '400': { description: Invalid input }
components:
  securitySchemes:
    BearerAuth: { type: http, scheme: bearer, bearerFormat: JWT }
```

## 4. SDK Generation (Python)
Used **OpenAPI Generator CLI** (generator version 7.29.0):
```bash
openapi-generator-cli generate -i openapi.yaml -g python -o sdk --package-name task_management_sdk
```
Generated client structure:
```
sdk/
├── task_management_sdk/
│   ├── api/projects_api.py, tasks_api.py   # endpoint clients
│   ├── models/ (project.py, task.py, ...)  # data models
│   ├── api_client.py, configuration.py, rest.py, exceptions.py
├── docs/ (ProjectsApi.md, TasksApi.md, Project.md, Task.md)
├── test/, requirements.txt, setup.py, pyproject.toml
```

## 5. Zudoku Documentation
Created a local **Zudoku v0.96.0** project (`npm create zudoku@latest site`) and connected `openapi.yaml`.

Configuration `zudoku.config.tsx`: `basePath: "/task-management-api-1-/"`, API source `apis: [{ type: "file", input: "./openapi.yaml", path: "/api" }]`.

Menu structure (as required by the assignment):
- **Top menu:** About (short description of the project author);
- **Left menu:** API Reference (interactive documentation from OpenAPI), **Installation** (requirements, SDK installation, usage example — item 4), **Authorization** (JWT Bearer from the OpenAPI document), **About** (author and repository — item 5).

Pages: `pages/index.mdx`, `pages/installation.md`, `pages/authorization.md`, `pages/about.md`.

## 6. Version Control and Deployment
The GitHub repository contains `openapi.yaml`, `sdk/`, `site/` (Zudoku project), and `.github/workflows/deploy.yml`.

Deployment to GitHub Pages runs through GitHub Actions: checkout → setup-node (24) → `npm ci` → `npm run build` (in `site/`) → `upload-pages-artifact` (`site/dist/task-management-api-1-`) → `deploy-pages`. Pages source: **GitHub Actions**.

## 7. Links (as required by the assignment)
- **SDK repository (OpenAPI + SDK + Zudoku):** https://github.com/pcheell001/task-management-api-1-
- **Documentation (GitHub Pages):** https://pcheell001.github.io/task-management-api-1-/

## 8. Conclusions
During this laboratory work, a REST API for the "Task management system" domain was designed (CRUD for the Task and Project entities, request parameters, status codes, examples), described in OpenAPI 3.0.3 (YAML), and validated in Swagger Editor. OpenAPI Generator produced a Python SDK client. A Zudoku documentation project was created with an About item in the top menu and Installation, Authorization, About, plus an interactive API Reference in the left menu; the documentation was deployed to GitHub Pages via GitHub Actions. The work demonstrated the full API documentation cycle: design → specification → client generation → documentation publishing.
