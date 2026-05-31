# FileVault — Free File Sharing Site

A simple, static file sharing site. No server, no database, no registration required.  
Works 100% on **GitHub Pages** — completely free to host.

## How to add your files

1. Upload your files to the `files/` folder in this repo
2. Open `index.html` and find the `FILES` array near the bottom of the `<script>` tag
3. Add a new entry for each file:

```javascript
{
  id: 7,                              // unique number
  name: "my-file.zip",               // filename shown on site
  desc: "Description of the file.",  // short description
  category: "software",              // software / docs / media / other
  size: "1.2 MB",                    // display size (you set this manually)
  sizeBytes: 1258291,                // actual bytes (optional, for sorting)
  date: "2024-02-01",                // date added YYYY-MM-DD
  path: "files/my-file.zip",         // path relative to index.html
  downloads: 0                       // leave at 0
}
```

4. Commit and push. Done!

## GitHub Pages setup

1. Push this repo to GitHub
2. Go to repo **Settings → Pages**
3. Set source to `main` branch, `/ (root)` folder
4. Your site will be live at `https://yourusername.github.io/reponame`

## Features

- Search files
- Filter by category (Software, Documents, Media, Other)
- File detail popup with download button
- Sidebar with stats and recent files
- Pagination
- No ads, no tracking, no login

## File structure

```
/
├── index.html        ← the whole site is here
├── README.md
└── files/            ← put your files here
    ├── myfile.zip
    └── ...
```
