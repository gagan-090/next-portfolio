To fix a slow PostgreSQL query, run it with `EXPLAIN (ANALYZE, BUFFERS)`, find the step that reads far more rows than it returns, and add an index that matches the filter and the sort order. If many queries are slow at once, check the number of connections and use a pooler. Do both before you pay for a bigger server.

## Step 1: find the slow queries

Do not guess. The `pg_stat_statements` extension records what your app really runs:

```sql
SELECT round(total_exec_time) AS total_ms, calls, round(mean_exec_time) AS avg_ms, query
FROM pg_stat_statements
ORDER BY total_exec_time DESC
LIMIT 10;
```

Sort by total time, not average. A 20 ms query that runs a million times a day costs more than a report that takes four seconds each morning.

## Step 2: read the plan

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, status, created_at
FROM trips
WHERE company_id = 42 AND status = 'active'
ORDER BY created_at DESC
LIMIT 20;
```

Look for three things:

- **Rows Removed by Filter** with a large number: Postgres read many rows and threw them away.
- **Estimated and actual rows** that are far apart: run `ANALYZE trips;` to refresh the statistics.
- **Sort Method: external merge**: the sort did not fit in memory and went to disk.

A sequential scan is not always bad. On a small table, or when you need most of the rows, it is the fastest option.

## Step 3: add the right index

Put the columns you compare with `=` first, then the column you sort or filter by range:

```sql
CREATE INDEX CONCURRENTLY idx_trips_company_status_created
ON trips (company_id, status, created_at DESC);
```

`CONCURRENTLY` lets the app keep writing while the index is built.

**Index only the rows you need.** If most trips are completed and the app only lists active ones, a partial index stays small:

```sql
CREATE INDEX CONCURRENTLY idx_trips_active
ON trips (company_id, created_at DESC)
WHERE status = 'active';
```

**Use BRIN for large logs.** For GPS points or events stored in time order, a BRIN index is a tiny fraction of the size of a normal one:

```sql
CREATE INDEX idx_gps_time ON gps_points USING brin (recorded_at);
```

Every index slows down writes a little, so remove the ones that are never used. `pg_stat_user_indexes` shows how often each one is read.

## Step 4: stop asking a hundred times

If a page loads 50 trips and then fetches the driver for each, that is 51 queries. Fetch them together with a join, or with your ORM's include option. This is often a larger gain than any index.

## Step 5: control connections

Each Postgres connection is a separate process that uses memory. Serverless apps can open hundreds. A pooler such as PgBouncer, or Supavisor on Supabase, lets many clients share a few connections. In transaction mode, features that depend on a session, such as `LISTEN`, will not work, so keep a direct connection for those.

## Common questions

### Why does Postgres ignore my index?

Usually because the table is small, the filter matches most rows, or the query wraps the column in a function, as in `lower(email)`. For that last case, create the index on `lower(email)`.

### Does column order in an index matter?

Yes. An index on `(company_id, status)` is good for `company_id` alone, but poor for `status` alone. [PostgreSQL 18](https://www.postgresql.org/docs/release/18/) can sometimes skip through the first column when it has few different values, but do not design around that.
