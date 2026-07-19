```mermaid
flowchart TD
    A[User] --> B[CLI]
    B --> C[Workflow Engine]
    C --> D[Project Scanner]
    D --> E[Load Configuration]
    E --> F[Validate Environment]
    F --> G{Platform}

    G -->|Android| H[Android Builder]
    G -->|iOS| I[iOS Builder]

    H --> J[Artifact Manager]
    I --> J

    J --> K[Plugin Manager]
    K --> L[Build Summary]
    L --> M[Exit]
```