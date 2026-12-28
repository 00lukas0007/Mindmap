# Mindmap

Schlichte Web-App für Mindmap-Notizen: Ordner, Notizbücher mit Seiten, Textblöcke, Emojis und Verbindungen.

- App: https://00lukas0007.github.io/Mindmap/
- Reines HTML und JavaScript ohne Build. GitHub Pages liefert den Branch `main` direkt aus.
- Notizen liegen nur im Browser (localStorage). Optional gleicht die App sie über ein geheimes Gist im eigenen GitHub-Konto ab. Der Token dafür (Recht `gist`) wird je Gerät in der App eingegeben und gehört nie in dieses Repository.
- Bei Änderungen an den Dateien die Versionsnummer in `sw.js` (`V`) und in `index.html` (`?v=`, auch bei den Symbolen dort und in `manifest.webmanifest`) gemeinsam erhöhen.
