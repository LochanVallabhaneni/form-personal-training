# FORM — Personal Training

A standalone, responsive home-workout and nutrition web application. No ChatGPT subscription, API keys, database, paid fitness subscription or package installation is needed to use the app.

## Features

- Personalized two-, three- or four-day weekly training plans based on experience, equipment and goals.
- 36 exercises, search and filters, favorites, custom workouts, form tips, and external trainer video demonstrations.
- Visual front/back muscle diagrams and an illustrated muscle atlas.
- Live workout sessions with editable sets, reps, weight, rest timers, and exercise feedback.
- Muscle coverage and exercise history, optional weight tracking, and progress charts.
- Balanced Indian meal ideas, nutrition and recovery habits, and a built-in rules-based coaching guide.
- Local browser storage, JSON data export, and import of an existing FORM backup.

## Run on your Windows laptop

Requirements: Node.js 18 or newer (the app itself is plain HTML, CSS and JavaScript).

1. Extract the downloaded ZIP to a folder.
2. Open the `FORM-Personal-Training` folder in VS Code.
3. Open Terminal in VS Code and run:

   ```powershell
   npm start
   ```

4. Open **http://localhost:8080** in your browser.
5. Fill in your profile and select your available workout equipment.

No `npm install` is required. The included local development server uses only Node's standard library. Alternatively, if Python is installed, you can launch the site with `py -m http.server 8080` and open the same URL.

To check source syntax:

```powershell
npm run check
```

Use the same address and browser when opening the app, so your locally stored workout history remains available.

## Push to your GitHub account

Create a new empty GitHub repository called `form-personal-training`. Do not create an initial README or license from GitHub if you are pushing these files into it for the first time.

Open the extracted project's root folder in a terminal:

```powershell
git init
git add .
git commit -m "Initial FORM personal training app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/form-personal-training.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username. Git may ask you to authenticate to GitHub.

## Host for free with GitHub Pages

GitHub Free supports Pages from a public repository. If you want the site private, use a local server or consider a hosting service with access control instead.

1. Open the GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)`.
5. Save, then wait for GitHub Pages to finish publishing.
6. Your project site will normally be available at:

   ```text
   https://YOUR_USERNAME.github.io/form-personal-training/
   ```

Because the app uses relative paths and static assets, it does not need a server deployment or a build step on GitHub Pages. The included server script is only for local development.

GitHub documentation:
- https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

On Android, open your hosted URL in Chrome and choose **Add to Home screen** if offered.

## Transfer existing workout data

Workouts and profile information are stored on the device in the browser's localStorage; they are not built into the project.

If you used the original hosted FORM app:

1. Open its **Profile → Export my data**.
2. Save the JSON backup privately.
3. In this standalone version, open **Profile → Import my data** and select the JSON backup. Import replaces the current browser's profile and history after confirmation.
4. Export backups periodically. Different browsers, domains, or cleared site storage will not automatically share the same records.

**Never commit your JSON data export to a public GitHub repository.** The included .gitignore excludes normal FORM backup filenames, but you should still review the files before committing. The source starts with a blank personal profile so your name, height, age and weight do not appear in the repository.

## Project structure

```text
FORM-Personal-Training/
├── index.html       # Application entry point
├── style.css        # Responsive visual design
├── app.js           # Interface, workouts, profile, storage and coach
├── data.js          # 36 exercise entries, video links, muscle atlas and programs
├── hero.png         # Original generated fitness banner
├── server.cjs       # Zero-dependency local Node.js server
├── package.json     # Local start and syntax check commands
├── .nojekyll        # Static GitHub Pages publishing compatibility
├── .gitignore       # Excludes local data backups and secrets
└── README.md        # Setup, deployment and backup instructions
```

## External resources and limitations

- Exercise video demonstrations are linked or embedded from YouTube. They are not video files in this project. Internet access and availability from the video host are required; some videos may be unavailable or embedding may be disabled. Use the linked exercise technique reference if needed.
- Google Fonts is optional and has system-font fallbacks.
- Training records stay in local browser storage. There is no cloud synchronization, authentication, live AI API, or biometric measurement.
- The coach offers general training guidance, not medical or individualized nutrition advice. Exercise maps are simplified illustrations. Seek professional guidance for injuries, health conditions or specific nutritional needs.

The app's content references ACE, NHS, CDC, WHO, Fitbod and public trainer video resources. The hero image was generated for this project. Third-party videos remain hosted by their respective owners.
