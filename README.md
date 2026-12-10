# Sentrix landing website

A responsive, static landing page for Sentrix. It uses HTML, CSS and vanilla JavaScript and can be hosted on GitHub Pages.

## 1. Connect the real app

Open `config.js` and replace `YOUR-RENDER-APP-URL` with the actual public Render URL:

```js
window.SENTRIX_APP_URL = "https://your-app-name.onrender.com";
```

Save the file. The main **Try Sentrix** button will then open your Render app.

## 2. Preview locally

You can simply open `index.html` in a browser. For a local server, open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## 3. Publish with GitHub Pages

1. Create a new public GitHub repository named `sentrix-website`.
2. Upload the contents of this folder (not the containing folder itself) to the repository root. `index.html` should be visible at the top level.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch **main** and folder **/(root)**, then click **Save**.
6. Wait for GitHub Pages to publish. The site URL will usually be `https://YOUR-USERNAME.github.io/sentrix-website/`.
7. Test the site on both laptop and phone. After later edits, commit and push the changed files; Pages will publish the update.

## Important notes before launch

- Replace the app URL in `config.js`.
- Check that the email address in the page is the intended public contact address.
- The privacy and cookie wording is deliberately cautious. Confirm the live app's logs, hosting, API providers, and cookie/storage behaviour before making stronger promises such as “data never leaves our servers” or “no data is stored.”
- The landing page itself does not set tracking cookies. Google Fonts are loaded from Google's servers; if you want to avoid third-party requests entirely, remove the Google Fonts links and use system fonts.
- The page explains the product at a high level. Make sure feature descriptions match the deployed Sentrix backend before launch.
