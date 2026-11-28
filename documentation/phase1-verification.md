# Phase 1 manual verification

- [ ] Landing page displays correctly on mobile and desktop.
- [ ] Mobile bottom navigation is reachable and does not overlap content.
- [ ] Desktop sidebar appears at large widths.
- [ ] `/dashboard` redirects an anonymous visitor to `/login`.
- [ ] `/login` redirects a signed-in visitor to `/dashboard`.
- [ ] Email signup sends a verification email when Email auth is enabled.
- [ ] Login works with a verified account.
- [ ] Google OAuth redirects through `/auth/callback` and reaches the dashboard.
- [ ] Password recovery sends a reset email.
- [ ] Logout ends the session and returns to the landing page.
- [ ] Profile and settings rows are created for a new user.
- [ ] A user cannot update another user's settings or profile role.
- [ ] `npm run build` succeeds with real Supabase environment variables.
