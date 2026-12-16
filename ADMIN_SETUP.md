# Hiba Shakeel Portfolio

React + Vite portfolio with a black, soft multicolor visual theme and a Firebase-protected admin workspace.

## Run locally

1. Install Node.js (current LTS).
2. In this folder run `npm install`.
3. Copy `.env.example` to `.env` and fill in your Firebase Web App configuration.
4. Run `npm run dev`.

## Firebase setup (required for the private admin dashboard)

1. Create/open a Firebase project.
2. Add a Web App and copy its configuration values into `.env`.
3. Enable **Authentication → Sign-in method → Email/Password**.
4. Create your own administrator login under **Authentication → Users**.
5. Enable **Realtime Database**.
6. In Realtime Database Rules, paste the contents of `database.rules.json` and publish.
7. Copy the UID of your administrator account from Authentication → Users.
8. In Realtime Database Data, manually create this record (use your real UID):

   `admins / YOUR_AUTH_UID = true`

   This is a one-time setup performed by the project owner in the Firebase console. Do not expose this UID as a password or share your admin login.

9. Open `/admin` on your deployed site and sign in with that account.

The admin page checks the signed-in user's UID against `/admins/{uid}`. Only approved admins can write to `/portfolio`. Public visitors can read portfolio content but cannot see or use admin controls. Do not weaken the database rules to make the dashboard work.

## Managing content

The admin workspace at `/admin` manages:
- Projects
- Certificates
- Skills
- Experience
- Leadership

Changes are saved to Realtime Database under `/portfolio/{section}` and appear on the public portfolio. For `tags` and `links`, enter valid JSON arrays. Project links use objects such as:

`[{"label":"GitHub Repository","url":"https://github.com/your-account/your-project"}]`

Certificate `image` can be a public image URL or a path hosted in your site's `public` folder (for example `/certificates/my-certificate.png`). Keep certificate images free of private information.

## Deployment

Add the same `VITE_FIREBASE_*` values as environment variables in your hosting provider (for example Vercel), then redeploy. Never commit your real `.env` file. The `.env.example` file contains placeholders only.

## Notes

- The public site keeps its existing portfolio content as fallback if Firebase is not configured or a section has not yet been populated.
- This project uses Firebase Email/Password Auth and Realtime Database. Firebase Storage is initialized for future file-upload workflows; this version uses an image URL/path field for certificate images.
