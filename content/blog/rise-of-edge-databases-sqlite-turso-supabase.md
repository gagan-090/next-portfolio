Most apps do not need an edge database. If your users are mainly in one country, a normal Postgres database in a nearby region, with caching, is simpler and fast enough. Edge databases and read replicas help when users on several continents read the same data often and you have measured the distance as the real delay.

## What problem they solve

A request from Delhi to a database in the eastern United States takes roughly a fifth of a second to travel there and back. One trip is acceptable. A page that makes six queries one after another takes over a second before any work is done.

There are three ways to fix that, from cheapest to most complex:

1. **Move the database closer.** Choose the region where most of your users live. Many projects start in a US region by default and never change it.
2. **Make fewer trips.** Combine six queries into one, or cache results that rarely change.
3. **Copy the data to several places.** This is where edge databases come in.

Try them in that order. The first two fix most slow apps.

## The main options

| Option | How it works | Fits |
| --- | --- | --- |
| Postgres in one region | One database, close to your users | Most business apps |
| Postgres with read replicas | Extra read-only copies in other regions | Users on several continents, heavy reading |
| SQLite services such as Turso | Light SQLite databases, often one per customer | Many small, separate datasets |
| Key-value cache | Small values stored near users | Sessions, settings, feature flags |

Supabase offers read replicas on its paid plans. Turso is built on libSQL, a fork of SQLite.

## The catch: copies are slightly old

A replica receives changes a moment after the main database. A user saves a new address, the page reloads from a replica and the old address is still there. Send reads to the main database for a short time after someone writes, or show the saved value straight away on the screen.

Writes still travel to the main database, so replicas do nothing for an app that mostly saves data.

## SQLite on the phone is a different thing

For mobile apps, the most useful "edge" is the device itself. A driver app that keeps today's trips in SQLite on the phone opens instantly with no network at all. That is a bigger improvement than any server region can give. I explain the pattern in [how a driver app should work without signal](/guides/offline-driver-app).

## Questions to ask before choosing

- Where are your users? Check analytics, not assumptions.
- How long does one query take when run next to the database? If it is slow there, an index will help more than a replica.
- Is the data mostly read or mostly written?
- Who will look after it when replication falls behind?

## Common questions

### Is Supabase an edge database?

Not by default. A Supabase project is a Postgres database in the region you pick. Edge functions run closer to users, but each query still travels to the database unless you add replicas or caching.

### Can SQLite handle a production website?

Yes, for many sites that mostly read. It allows one writer at a time, so apps with many people saving at once are better on Postgres.
