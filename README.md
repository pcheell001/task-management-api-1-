# ЗВІТ
## Лабораторна робота №3. Документування API за допомогою OpenAPI та Zudoku

**Виконав:** Кожадей Артем (pcheell001), магістр, спеціальність «Інженерія програмного забезпечення», ЗНУ
**Варіант (предметна область):** Task management system — сутності **Task**, **Project**
**Мова генерації SDK:** Python
**Дата:** 29.12.2026

---

## 1. Мета роботи
Опанувати специфікацію OpenAPI та застосувати її для генерації клієнтів SDK; інтегрувати OpenAPI-документ у проєкт для створення інтерактивної документації на прикладі Zudoku; виконати деплой документації на GitHub Pages.

## 2. Проєктування REST API

### 2.1. Сутності предметної області
| Сутність | Поля |
|---|---|
| **Project** | `id`, `name`, `description`, `createdAt` |
| **Task** | `id`, `projectId`, `title`, `status` (todo / in_progress / done), `priority` (low / medium / high), `createdAt` |

### 2.2. Таблиця ендпоінтів (CRUD-операції)
| Метод | Шлях | Операція | Успіх | Помилки |
|---|---|---|---|---|
| POST | `/projects` | Створити проєкт | 201 | 400, 401 |
| GET | `/projects` | Список проєктів | 200 | 401 |
| GET | `/projects/{id}` | Проєкт за id | 200 | 404 |
| PUT | `/projects/{id}` | Оновити проєкт | 200 | 404 |
| DELETE | `/projects/{id}` | Видалити проєкт | 204 | 404 |
| POST | `/tasks` | Створити задачу | 201 | 400, 401 |
| GET | `/tasks` | Список задач (фільтр `?status=`) | 200 | 401 |
| GET | `/tasks/{id}` | Задача за id | 200 | 404 |
| PUT | `/tasks/{id}` | Оновити задачу | 200 | 404 |
| DELETE | `/tasks/{id}` | Видалити задачу | 204 | 404 |

### 2.3. Параметри запитів
- **path-параметр** `id` (integer, обов'язковий) — ідентифікатор сутності;
- **query-параметр** `status` (enum: `todo`, `in_progress`, `done`) — фільтрація списку задач;
- **тіло запиту** (JSON): `ProjectCreate {name*, description}`, `TaskCreate {projectId*, title*, status, priority}`.

### 2.4. Авторизація
JWT Bearer Token: `components.securitySchemes.BearerAuth` (type: `http`, scheme: `bearer`, bearerFormat: `JWT`). Заголовок кожного запиту: `Authorization: Bearer <token>`. Без токена — `401 Unauthorized`.

### 2.5. Приклади
Запит: `POST /tasks`
```json
{ "projectId": 1, "title": "Write OpenAPI spec", "priority": "high" }
```
Відповідь `201`:
```json
{ "id": 10, "projectId": 1, "title": "Write OpenAPI spec",
  "status": "todo", "priority": "high", "createdAt": "2026-12-28T12:00:00Z" }
```

## 3. OpenAPI-специфікація
Створено файл **`openapi.yaml`** (OpenAPI **3.0.3**, YAML). Валідність перевірено в онлайн-редакторі **Swagger Editor** (editor.swagger.io) — помилки відсутні, ендпоінти розгорнуто в інтерактивну документацію.

Фрагмент специфікації:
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
![Swagger Editor](screenshots/swagger_editor.png)

## 4. Генерація SDK (Python)
Використано **OpenAPI Generator CLI** (версія генератора 7.29.0):
```bash
openapi-generator-cli generate -i openapi.yaml -g python -o sdk --package-name task_management_sdk
```
Структура згенерованого клієнта:
```
sdk/
├── task_management_sdk/
│   ├── api/projects_api.py, tasks_api.py   # клієнти ендпоінтів
│   ├── models/ (project.py, task.py, ...)  # моделі даних
│   ├── api_client.py, configuration.py, rest.py, exceptions.py
├── docs/ (ProjectsApi.md, TasksApi.md, Project.md, Task.md)
├── test/, requirements.txt, setup.py, pyproject.toml
```
![Структура SDK](screenshots/sdk_structure.png)

## 5. Документація Zudoku
Створено локальний проєкт **Zudoku v0.96.0** (`npm create zudoku@latest site`), підключено `openapi.yaml`.

Конфігурація `zudoku.config.tsx`: `basePath: "/task-management-api-1-/"`, API-джерело `apis: [{ type: "file", input: "./openapi.yaml", path: "/api" }]`.

Структура меню (відповідно до завдання):
- **Верхнє меню:** About (короткий опис автора проєкту);
- **Ліве меню:** API Reference (інтерактивна документація з OpenAPI), **Installation** (вимоги, встановлення SDK, приклад використання — пп. 4), **Authorization** (JWT Bearer з OpenAPI-документу).

Сторінки: `pages/index.mdx`, `pages/installation.md`, `pages/authorization.md`, `pages/about.md`.


## 6. Система контролю версій та деплой
Репозиторій GitHub: `openapi.yaml`, `sdk/`, `site/` (Zudoku-проєкт), `.github/workflows/deploy.yml`.

## 7. Посилання (за вимогою завдання)
- **SDK-репозиторій (OpenAPI + SDK + Zudoku):** https://github.com/pcheell001/task-management-api-1-
- **Документація (GitHub Pages):** https://pcheell001.github.io/task-management-api-1-/

## 8. Висновки
У ході виконання лабораторної роботи спроєктовано REST API предметної області «Task management system» (CRUD для сутностей Task і Project, параметри запитів, статус-коди, приклади), описано його у форматі OpenAPI 3.0.3 (YAML) та перевірено валідність у Swagger Editor. За допомогою OpenAPI Generator згенеровано SDK-клієнт мовою Python. Створено проєкт документації Zudoku з пунктом верхнього меню About та пунктами лівого меню Installation, Authorization, About і інтерактивним API Reference; виконано деплой документації на GitHub Pages через GitHub Actions. Робота продемонструвала повний цикл документування API: проєктування → специфікація → генерація клієнта → публікація документації.
