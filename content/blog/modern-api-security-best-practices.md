Most API breaches come from simple gaps, not clever attacks. Check on the server that the user may access that specific record, limit how often sensitive endpoints can be called, validate every input, and return only the fields the screen needs. CORS does not protect your API from attackers. It only controls what browsers allow other websites to read.

## API security checklist

1. Every endpoint that needs a login checks it.
2. Every record is checked against the user who asks for it.
3. Login, OTP and password reset have strict limits.
4. Input is validated, with a maximum size.
5. Responses contain only the fields that are needed.
6. Lists have a maximum page size.
7. Errors do not reveal queries, file paths or stack traces.
8. Keys are kept in the environment, and can be replaced quickly.

## The gap I would check first

A signed-in user opens `/api/invoices/1041`, changes it to `1042` and sees another company's invoice. The login check passed, but nobody checked ownership.

```js
app.get('/api/invoices/:id', requireLogin, async (req, res) => {
  const invoice = await db.invoice.findFirst({
    where: { id: Number(req.params.id), companyId: req.user.companyId },
  });
  if (!invoice) return res.status(404).json({ error: 'Not found' });
  res.json(invoice);
});
```

The company ID comes from the login, never from the request. In Supabase or Postgres, row level security applies the same rule inside the database, so one forgotten check does not expose everything.

## Rate limits that make sense

One limit for the whole API is too loose for login and too strict for normal browsing. Set them by risk:

| Endpoint | Limit by | Starting point |
| --- | --- | --- |
| Send OTP | Phone number and IP | 3 in 10 minutes |
| Login | Account and IP | 5 in 15 minutes |
| Search | User | 60 a minute |
| Normal reads | User | 300 a minute |

Adjust these after you see real traffic. In India many people share one IP address through their mobile network, so a limit based on IP alone will block real customers.

If you run several servers, keep the counters in a shared store such as Redis.

## What CORS does and does not do

CORS tells a browser which websites may read your API's responses. A script, a mobile app or a command-line tool ignores it completely. Set it to your own domains, and never combine a reflected origin with `credentials: true`, because that lets any site act with your user's cookies. Then secure the API as though CORS did not exist.

## Validate, then trust

```js
const TripInput = z.object({
  pickup: z.string().trim().min(3).max(200),
  weightKg: z.number().positive().max(60000),
  vehicleType: z.enum(['open', 'container', 'trailer']),
});

const result = TripInput.safeParse(req.body);
if (!result.success) return res.status(400).json({ error: 'Check the highlighted fields' });
```

Use `result.data` afterwards, not `req.body`. That way a hidden extra field such as `isAdmin: true` never reaches your database.

## Mobile apps need extra thought

The app is in the attacker's hands, so any key inside it is public. Old versions also stay installed for months. Before you tighten an endpoint, check which app versions still use it, or you will break the app for people who have not updated. There is more in [Flutter app security best practices](/blog/securing-cross-platform-mobile-applications).

## Common questions

### Is an API key enough to protect an API?

It identifies an app, not a person. Use it for servers talking to servers, and a user login for anything personal.

### Do small companies need a web application firewall?

It is helpful and often included with hosting or a CDN. It filters common attacks, but it cannot know that invoice 1042 belongs to someone else.
