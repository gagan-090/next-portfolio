Put your web app, mobile app and shared code in one repository when the same small team works on all of them. Use Turborepo if you want a light setup that runs your existing scripts faster. Use Nx if you want generators, rules about which project may use which, and more structure. If separate teams release on separate schedules, separate repositories are fine.

## What a monorepo actually solves

Imagine the `Trip` type defined three times: in the API, the website and the mobile app. Someone adds a field to one of them. The other two still compile and then fail for a user. In a monorepo there is one definition, and a mistake breaks the build before it breaks the app.

A typical layout:

```text
apps/
  web/        Next.js dashboard
  mobile/     React Native app
  api/        backend
packages/
  types/      shared TypeScript types
  validation/ shared form and API rules
  config/     lint and TypeScript settings
```

## Share rules, not screens

Types, validation, API clients and price calculations share well. Screens usually do not. A web table and a mobile list have different jobs, and forcing them into one component produces something that is poor at both. Begin with `types` and `validation`, and stop there until something else is clearly duplicated.

## Turborepo or Nx?

| | Turborepo | Nx |
| --- | --- | --- |
| Setup | Small config file | More to learn |
| Task caching | Yes | Yes |
| Code generators | Basic | Extensive |
| Rules between projects | Basic | Strong |
| Good fit | One to ten developers | Larger teams with many projects |

Both skip work that has not changed. If only the website changed, the mobile tests do not run again.

```json
{
  "tasks": {
    "build": { "dependsOn": ["^build"], "outputs": ["dist/**", ".next/**", "!.next/cache/**"] },
    "test": { "dependsOn": ["^build"] }
  }
}
```

## The React Native part

This is where most setups go wrong. Metro, the React Native bundler, has to find packages outside the app folder, and there must be exactly one copy of `react` and `react-native`. Two copies give the confusing "invalid hook call" error. Test a release build on Android and iOS in the first week, before you move any real code.

Flutter apps can live in the same repository, but they cannot import TypeScript. Share the API definition instead and generate the Dart code from it.

## When not to use one

- The mobile app is built by an outside company that should not see the backend.
- You have one app and no shared code.
- Your deployments already work, and duplicated code is not causing bugs.

## Common questions

### Does a monorepo mean one deployment?

No. Each app is still built and released separately. Only the source code lives together.

### Can I move existing repositories without losing history?

Yes. Git can merge a repository into a subfolder and keep its history. Move one project at a time and let the team work with it for a week before moving the next.
