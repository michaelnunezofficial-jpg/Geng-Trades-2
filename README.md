# GENG TRADES SIGNALS
Trade Smart. Move Silent.

A starter web app for manually published XAUUSD signals. Includes member login, admin member management, signal creation with direction/price validation, manual outcome marking, and PostgreSQL persistence. Black/gold responsive UI. No automatic trading, market feed, Telegram, payments, or push notifications yet. No affiliation with other signal platforms.

## Railway deployment
1. Put the contents of this folder in a new GitHub repository (do not upload .env or node_modules).
2. In Railway, create a project, add a PostgreSQL service, and deploy the GitHub repository as a new service.
3. In the app service Variables, set DATABASE_URL to a reference to the PostgreSQL service's DATABASE_URL (use Railway's variable reference picker), ADMIN_EMAIL to your email, ADMIN_PASSWORD to a unique password of 12–72 characters, and NODE_ENV=production. Railway supplies PORT.
4. Deploy. The app creates its tables and initial admin on startup. Generate a public domain in the app service networking settings. Use HTTPS.
5. Sign in as admin, create a member with a unique temporary password, and publish a signal. Members can view the feed; only admins can publish or close signals. Refresh loads the latest feed.

## Local development
Install Node.js 20+ and PostgreSQL. Run `npm install`, set DATABASE_URL, ADMIN_EMAIL and ADMIN_PASSWORD in your shell environment, then `npm start`. Open http://localhost:3000. Do not set NODE_ENV=production for plain HTTP local testing.

## Notes
Admin credentials are used only to create the initial admin; changing the environment password later does not reset the stored password. Use a secure database backup and restrict access to secrets. Member accounts can be disabled but there is no self-service password reset in this starter. Review security and applicable financial regulations before public launch. The signal feed is manually entered, not a live market price or a guarantee of performance. Status labels are manually assigned; marking TP1, TP2, TP3 or SL closes the signal. The feed displays the latest 200 signals.
