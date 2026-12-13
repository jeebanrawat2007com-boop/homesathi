# HomeSathi login setup

## Supabase
1. SQL Editor: run `supabase-setup.sql`.
2. Authentication > Providers (Sign In) > Email: enable it, keep **Confirm email** on, set minimum password length to 8.
3. Authentication > URL Configuration: Site URL `https://homesathi.homes/`; add the same address to Redirect URLs. This covers both verification and password reset.
4. Authentication > Emails > SMTP: add your own SMTP provider. The built-in sender is only for testing (team members' addresses, very low limit).
5. Copy the Project URL and **publishable** key into the top of `auth.js`.

## GitHub Pages
Upload `index.html` and `auth.js` to the repository root (keep the `CNAME` file). Commit, wait for the deploy, and enable **Enforce HTTPS** in Settings > Pages.

## Test
1. Register a tenant, open the email link, and check you reach the Tenant Dashboard.
2. Register the same email again: it should be refused.
3. Wrong password: rejected. Right password, then refresh: still logged in.
4. Log out, then open a dashboard: you are sent to login.
5. Register a landlord: only the landlord dashboard and Add Property open.
6. Forgot password: open the link, set a new password, log in with it.
7. With two accounts, confirm each sees only its own profile.
