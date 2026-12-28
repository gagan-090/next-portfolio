React 19 does not include signals. State in React 19 still lives in `useState`, `useReducer` and Context, with new hooks for forms and async work, and an optional compiler that removes most manual memoisation. For most apps, the right setup is a data-fetching library for server data, a small store such as Zustand for shared UI state, and `useState` for everything else.

## Does React 19 have signals?

No. A signal is a value that updates only the exact piece of the page that reads it. Preact, Solid and Angular have them. React works differently: when state changes, the component that owns it renders again, along with its children, and React then updates only the parts of the page that changed.

You can add signals to React with `@preact/signals-react`, but it changes how rendering works underneath. That is a risk when you upgrade React or use the compiler, so I would only consider it for a screen that updates many times a second and has already been measured as too slow.

## What React 19 added for state

The full list is in the [React 19 release post](https://react.dev/blog/2024/12/05/react-19). These are the parts that change how you handle state:

| Feature | What it replaces |
| --- | --- |
| `useActionState` | Separate loading, error and result state around a form |
| `useOptimistic` | Hand-written "show it now, undo it if it fails" code |
| `use` | Reading a promise or context inside a condition |
| React Compiler (opt-in) | Most `useMemo`, `useCallback` and `React.memo` calls |

A form that used to need three pieces of state now needs one hook:

```jsx
import { useActionState } from 'react';

function RenameTrip({ trip, saveName }) {
  const [error, submit, pending] = useActionState(async (_previous, formData) => {
    const result = await saveName(trip.id, formData.get('name'));
    return result.ok ? null : result.message;
  }, null);

  return (
    <form action={submit}>
      <input name="name" defaultValue={trip.name} />
      <button disabled={pending}>{pending ? 'Saving...' : 'Save'}</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
```

## When is Context enough?

Context suits values that many components read and that rarely change: the signed-in user, the theme, the language. The problem starts when one large object holds everything. Any change to it renders every component that reads it, including the ones that only wanted the theme.

Split it before you replace it. Two small contexts, one for the user and one for the cart, solve most of the slow screens blamed on Context.

## When to use Zustand or Redux

Use a store when several distant screens change the same data often, such as filters, a cart or a multi-step form. With Zustand, a component subscribes to only the value it needs:

```jsx
const count = useCart((state) => state.items.length);
```

Redux Toolkit is still a good choice for large teams that want strict patterns and detailed debugging. There is no reason to rewrite a Redux app that works.

## Keep server data out of your store

This matters more than the choice of library. A list of orders from an API is a copy of something that lives elsewhere. It goes stale, it needs refetching and two screens may ask for it at once. TanStack Query, SWR or server components handle that. Copying the response into Zustand means writing all of it again yourself.

## A simple decision list

1. Used by one component? `useState`.
2. Comes from the server? TanStack Query, SWR or a server component.
3. Rarely changes and is read everywhere? Context.
4. Changes often and is shared by distant screens? Zustand or Redux Toolkit.
5. Still slow after measuring with the React Profiler? Now look at the compiler, then at signals.

## Common questions

### Do I still need useMemo in React 19?

If you have turned on the React Compiler, rarely. Without the compiler, React 19 behaves as before and `useMemo` still helps for expensive calculations.

### Can I use Zustand in server components?

No. Server components do not keep state between requests in the browser. Read data on the server, then pass it to a client component that uses the store.
