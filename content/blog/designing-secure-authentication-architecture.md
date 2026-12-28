For a website, keep the login session in a cookie marked `HttpOnly`, `Secure` and `SameSite`. For a mobile app, keep tokens in the phone's secure storage. In both cases use short-lived access tokens, replace the refresh token each time it is used, and make sure you can cancel a session from the server. Unless login is your product, use a tested provider and do not build your own.

## Where to store the session

| Where | Website | Mobile app |
| --- | --- | --- |
| `HttpOnly` cookie | Recommended | Not typical |
| `localStorage` | Avoid | Not available |
| Keychain or Keystore | Not available | Recommended |
| Plain preferences file | Not available | Avoid |

`localStorage` can be read by any script on the page, including a compromised package or advert. An `HttpOnly` cookie cannot be read by scripts. An attacker who can run code on your page can still make requests as the user, so you must prevent script injection as well. The cookie limits the damage. It does not remove the risk.

```js
res.cookie('session', token, {
  httpOnly: true,
  secure: true,
  sameSite: 'lax',
  maxAge: 15 * 60 * 1000,
  path: '/',
});
```

## Lax or Strict?

`Strict` never sends the cookie when someone arrives from another site. That sounds ideal until a customer clicks a link in an email and appears to be signed out. `Lax` allows normal links and blocks cross-site form posts, which suits most business apps.

Neither one is complete protection against forged requests. Keep GET requests free of side effects, check the `Origin` header on changes and add a CSRF token for sensitive actions.

## Access and refresh tokens

1. The access token lasts about 15 minutes and is sent with each request.
2. The refresh token lasts days or weeks and is used only to get a new access token.
3. Each refresh token works once. If an old one is used again, assume it was stolen and end that login everywhere.

The third step has a trap in mobile apps. On a weak connection the app may send the refresh request, lose the reply and try again with the old token. Allow a short grace period, or you will sign out honest users in areas with poor signal.

## Sessions or JWTs?

| | Server session | JWT |
| --- | --- | --- |
| Cancel immediately | Yes | Only when it expires |
| Database lookup per request | Yes, usually cheap | No |
| Good for | Most web apps | Several services that must check the same login |

For one web app with one backend, a server session is simpler and easier to cancel. JWTs earn their place when several services need to trust the same login.

## Do not forget the ordinary parts

- Limit login attempts per account as well as per IP address.
- Give the same message for a wrong email and a wrong password.
- Make password reset links single-use, and expire them quickly.
- End other sessions when a password changes.
- Offer two-step login to administrators first, since their accounts matter most.

## OTP login in India

Many Indian apps use a phone number and an SMS code. It is convenient, but SMS costs money and bots can run up your bill. Limit codes per number and per device, add a waiting time between requests and expire each code after a few minutes.

## Common questions

### Should I use Supabase Auth, Firebase or Auth0?

Any of them is safer than a first attempt at building login. Choose the one that fits your database and check its price at the number of users you expect.

### Is it safe to put user details in a JWT?

Only details that are not private. A normal JWT is signed, not encrypted, so anyone who holds it can read it.
