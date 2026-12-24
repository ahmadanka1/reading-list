# Personal reading list

Save links to read later. Angular front end, Spring Boot API in `api/`.

## Run it

Requires Java 21, Node.js v24.13.0 and npm 11.6.2. No environment variables.

```bash
git clone https://github.com/ahmadanka1/reading-list
cd reading-list

# terminal 1
cd api
.\mvnw.cmd spring-boot:run      # macOS/Linux: sh mvnw spring-boot:run

# terminal 2, from the project root
npm install
npm start
```

Open http://localhost:4200.

## See each state

- **Empty:** open the app in a new private window.
- **Loading:** DevTools → Network → "Slow 4G", then reload.
- **Error:** stop the API and reload. Start it again and press "Try again".

## Design

Angular proxies `/bookmarks` to port 8080. Links are stored in a file-based H2 database in `api/data/`.

## Limitations

- No real authentication: a random ID in `localStorage` identifies the user.
- Clearing browser storage loses access to your list.
- Only URLs are saved, with no titles or editing.
- Local use only; not deployed.