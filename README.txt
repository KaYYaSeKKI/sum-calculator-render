# Sum Calculator — Render deployment

The project contains two separate applications:
- `server/` — Node.js + Express REST API (Render Web Service).
- `client/` — HTML/CSS/JavaScript frontend (Render Static Site).

## 1. Upload the project to GitHub

1. Create a new repository on GitHub, for example `sum-calculator-render`.
2. Upload the contents of this folder, keeping the `server` and `client` folders at the repository root.
3. Make sure GitHub shows both folders.

## 2. Deploy the backend (Web Service)

1. Open https://dashboard.render.com/
2. Click **New +** → **Web Service**.
3. Connect the GitHub repository.
4. Set:
   - Name: `sum-calculator-api` (or another available name)
   - Language / Runtime: `Node`
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance type: Free, if available in your account
5. Click **Deploy Web Service**.
6. Wait until the service status is **Live**.
7. Copy its public URL, for example `https://your-api-name.onrender.com`.
8. Test in a browser:
   - `https://YOUR-API-URL/health` should return `{"status":"ok"}`
   - `https://YOUR-API-URL/sum?a=10&b=20` should return `{"a":10,"b":20,"sum":30}`

## 3. Connect the client to the backend

1. In GitHub, open `client/index.html` and click Edit.
2. Find:
   `const API_BASE_URL = "https://YOUR-SERVICE-NAME.onrender.com";`
3. Replace the placeholder with the actual backend URL copied from Render. Do not add `/sum` at the end.
   Example: `const API_BASE_URL = "https://sum-calculator-api.onrender.com";`
4. Commit the change to the repository.

## 4. Deploy the frontend (Static Site)

1. In Render click **New +** → **Static Site**.
2. Select the same GitHub repository and branch.
3. Set:
   - Name: `sum-calculator-client` (or another available name)
   - Root Directory: `client`
   - Build Command: leave empty (plain HTML needs no build step)
   - Publish Directory: `.`
4. Click **Deploy Static Site**.
5. When the deploy is Live, open the frontend URL supplied by Render.

## 5. Test the application

Enter `10` and `20`, then click **Calculate Sum**. Expected result:
`Sum of 10 and 20 is 30`.

Try other values, including decimals and negative numbers.

## Notes

- The backend is a separate REST API. The frontend calls it using `fetch()`.
- CORS is enabled on the API so the separately hosted static client can send requests.
- On Render's free web-service tier, an inactive service may spin down and take some time to respond to the first request. See Render's current plan details.
