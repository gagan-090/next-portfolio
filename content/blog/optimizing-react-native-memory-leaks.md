Most memory leaks in React Native come from something that keeps running after a screen closes: a listener, a timer, a location watcher or a realtime subscription. Find them by opening and closing one screen several times while comparing heap snapshots in React Native DevTools, then return a cleanup function from the effect that started the work.

## Signs that your app has a leak

- It is fast at first and slow after twenty minutes of use.
- It crashes more on phones with 2 or 3 GB of memory, often with no JavaScript error.
- The same event is handled two or three times after you visit a screen repeatedly.

The last one is the easiest to spot. If a "trip updated" message appears twice, an old listener is still alive.

## The usual causes

### 1. Listeners and subscriptions without cleanup

```jsx
useEffect(() => {
  const channel = supabase
    .channel('trips')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'trips' }, onChange)
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}, [onChange]);
```

The returned function is the whole fix. The same pattern applies to `AppState`, `Keyboard`, `BackHandler`, push notification handlers and WebSockets.

### 2. Location watchers

This one matters most in driver and delivery apps. A GPS watcher that survives its screen drains the battery as well as memory.

```jsx
useEffect(() => {
  const watchId = Geolocation.watchPosition(onPosition, onError, { distanceFilter: 50 });
  return () => Geolocation.clearWatch(watchId);
}, []);
```

If tracking must continue after the screen closes, it does not belong in a screen. Start it from one background service that has a clear stop button.

### 3. Timers

Every `setInterval` needs a `clearInterval`. A forgotten five-second poll on a screen opened ten times becomes ten polls.

### 4. Screens that never unmount

With a stack navigator, screens underneath stay mounted. That is by design, so it is not a leak, but their timers and listeners keep running. Use `useFocusEffect` for work that should only happen while the screen is visible.

### 5. Large images

Showing a 12-megapixel photo in a small thumbnail still decodes the full image. Ask the server for a smaller version, or resize before saving. In a list of delivery photos this is often the entire problem.

## How to find a leak

Flipper used to be the standard advice. [React Native DevTools](https://reactnative.dev/docs/react-native-devtools) has replaced it for apps running on Hermes, and it includes a Memory panel.

1. Run the app and press `j` in the Metro terminal to open React Native DevTools.
2. Open the Memory panel and take a heap snapshot on the home screen.
3. Open and close the suspect screen ten times.
4. Take a second snapshot and compare it with the first.
5. Look for object counts that rose by ten, or by a multiple of ten.

If JavaScript memory is flat but the app still grows, the leak is on the native side. Use the Android Studio profiler or Xcode Instruments for that.

## Test it the way users do

Simulators hide leaks because your computer has plenty of memory. Test a release build on the cheapest phone your users own, for a full shift, with location and notifications switched on. For more on designing for real field conditions, see [how a driver app should work without signal](/guides/offline-driver-app).

## Common questions

### Does setting state after unmount cause a leak?

Not by itself. React removed that warning in version 18 because it was usually harmless. The real problem is whatever kept running long enough to call it.

### Do Flutter apps have the same problem?

Yes, in a different form. Controllers, streams and animation tickers must be closed in `dispose()`.
