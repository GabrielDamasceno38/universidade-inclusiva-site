<div align="center">
  <img src="preview/logo-universidade-inclusiva.png" alt="Universidade Inclusiva logo" width="150">

  # Universidade Inclusiva

  **A responsive and accessible guidance platform for UFPR students.**

  This project includes a Next.js interface, an ASP.NET Core API, a PostgreSQL database, and a static version ready for demonstration.
</div>

---

## About the project

**Universidade Inclusiva** brings together frequently asked questions about academic life in a platform that is simple to use. Students can search for topics, browse categories, and read organized answers with practical guidance and important notices.

The current content base includes 12 topics and 108 questions and answers. The experience was designed to work well on mobile phones, tablets, and computers, with special attention to accessibility and clear language.

## Features

- Instant search by question, answer, or keyword.
- Filters organized into thematic groups.
- Accordion-style questions and answers.
- Step-by-step guidance and notice blocks.
- Text-size controls.
- High-contrast mode.
- Keyboard navigation.
- Responsive interface.
- “Was this helpful?” feedback.
- API prepared for reading, searching, creating, editing, and deleting content.
- PostgreSQL persistence.
- Integrated execution with Docker Compose.
- Static version for demonstrations and quick publishing.

## Technologies

### Frontend

- Next.js
- React
- TypeScript
- Responsive CSS

### Backend

- C#
- ASP.NET Core Web API
- Entity Framework Core

### Database and infrastructure

- PostgreSQL
- Docker
- Docker Compose

### Demonstration version

- HTML5
- CSS3
- JavaScript
- JSON

## Project structure

```text
universidade-inclusiva/
├── frontend/             # Next.js + TypeScript application
├── backend/              # ASP.NET Core API
├── preview/              # Static version that opens in a browser
├── docs/                 # Internal editorial support materials
├── docker-compose.yml    # Integrated service execution
├── COMO-ABRIR.txt        # Quick-start instructions
├── MELHORIAS-V1.1.md     # Record of implemented improvements
└── README.md
```

## Quick preview

To open the project without installing any software:

1. Open the `preview` folder.
2. Open the `index.html` file.

The static version runs directly in the browser.

## Running the frontend

Requirements:

- Node.js 20.9 or later
- npm

Commands:

```bash
cd frontend
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Running the API

Requirements:

- A .NET SDK compatible with the project
- PostgreSQL or Docker

Start only the database with Docker:

```bash
docker compose up postgres -d
```

Then run the API:

```bash
cd backend
dotnet restore
dotnet run
```

In the development profile, the API is available at:

```text
http://localhost:5068
```

## Running the full project with Docker

From the project root:

```bash
docker compose up --build
```

Local services:

| Service | Address |
|---|---|
| Frontend | `http://localhost:3000` |
| API | `http://localhost:5068` |
| PostgreSQL | `localhost:5432` |

## Main API routes

```text
GET    /health
GET    /api/categories
GET    /api/faqs
GET    /api/faqs?q=estagio
GET    /api/faqs?category=trancamento
GET    /api/faqs/{id}
POST   /api/faqs/{id}/feedback
POST   /api/admin/faqs
PUT    /api/admin/faqs/{id}
DELETE /api/admin/faqs/{id}
```

Administrative routes use the following header:

```text
X-Admin-Key: value-configured-in-AdminApiKey
```

The example key must be replaced before any public deployment.

## Content organization

Questions and answers are stored in:

```text
frontend/data/faq-data.json
backend/Content/faq-data.json
preview/faq-data.json
preview/data.js
```

As long as the frontend, backend, and static version remain separate, editorial changes must be synchronized across these files.

## Available topics

- Getting to Know UFPR
- University Restaurants
- Academic Mobility
- Undergraduate Research
- CELIN and Languages
- Degree Program Leave
- Changing Degree Programs
- SIEPE
- Student Support and Financial Aid
- Mandatory Internship
- Paid Internship
- Lattes CV and Library Services

## Accessibility

The project considers:

- appropriate color contrast;
- text enlargement;
- high-contrast mode;
- keyboard navigation;
- appropriately sized touch targets;
- semantic structure;
- adaptation to different screen sizes.

## Deployment

The `preview` folder can be published directly with GitHub Pages. The frontend and API require hosting services compatible with Node.js, .NET, and PostgreSQL.

## Security

Never publish:

- real passwords;
- tokens;
- API keys;
- database credentials;
- students’ personal data.

Use environment variables and the hosting provider’s secret-management features.

## Information maintenance

Schedules, prices, deadlines, public notices, and academic criteria may change. This content should be reviewed periodically by the team responsible for the project.

## Next steps

- Connect the frontend directly to the API.
- Create secure authentication for the administration panel.
- Centralize content in a single data source.
- Add official links to the services presented.
- Configure automated tests.
- Deploy the services to a production environment.
- Configure a custom domain, HTTPS, a privacy policy, and an editorial review process.

## Project

Developed for **Universidade Inclusiva**, with the goal of making academic information and university opportunities easier for students to access.
