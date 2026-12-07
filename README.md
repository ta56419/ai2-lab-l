# LabL

Task Manager z listą bieżących zadań i archiwum. Zmiany są zapisywane w `todos.json` przez lokalne API.

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.43.

## Uruchomienie lokalne

1. Zainstaluj zależności poleceniem `npm ci`.
2. Uruchom API poleceniem `npm run api`. Lista zadań jest dostępna pod `http://localhost:55419/todos`.
3. W drugim terminalu uruchom `npm start -- --port 56419` i otwórz `http://localhost:56419`.

Jeśli port `56419` jest niedostępny, uruchom Angulara poleceniem `npm start -- --port 56431` i otwórz `http://localhost:56431`. Port API pozostaje `55419`.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
