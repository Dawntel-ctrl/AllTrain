# AllTrain

AllTrain is planned as an AI-guided martial arts training app. The first supported art is Iaido, with the app acting as a structured training companion that learns the user's goal, builds a daily path, assigns practice, tracks progress, and explains the art through a calm teacher voice.

The product should treat the curriculum database as the source of truth. AI should personalize, explain, quiz, and adapt training from approved content rather than inventing techniques or promising formal rank certification.

## First MVP

The first version focuses on Iaido beginners:

- Goal intake for users who want structure, discipline, rank preparation, or a beginner path.
- A daily lesson dashboard with one primary technique or concept per day.
- A small Iaido knowledge and technique library.
- Practice logging with confidence, difficulty, and notes.
- AI Sensei chat grounded in the structured Iaido curriculum.

## Prototype

Open the standalone prototype:

```txt
AllTrain.html
```

On Windows, you can double-click:

```txt
run-alltrain.cmd
```

The app runs as a single local HTML file and stores practice progress in browser local storage when available.

See [docs/mvp-blueprint.md](docs/mvp-blueprint.md) for the product plan and [data/iaido/beginner-curriculum.json](data/iaido/beginner-curriculum.json) for the first curriculum seed.
