# DetectiveDictator

An Online Version of the Mafia-style WWII Electon Game!

It's the board game Secret Hitler, but in you and your friends browsers!

Whereas a website such as secrethitler.io was made to provide to a community of online Secret Hitler players, I made this version for social-distancing game lovers who want to get their friends together for a Zoom board game night!

## Features

- Multiple lobby creation for simultaneous games hosted on one server!
- A user interface that stays true to the original game art style!
- Spectator compatibility!
- Handling client rejoins mid-game
- A fun lil' built-in chat
- Thumbs
- An anticipatory assasination bullet

## Built With

- Express
- Socketio
- React
- Sass
- Webpack
- Secret Hitler Print'n'Play ([colorized](https://drive.google.com/file/d/0B6bCrUGk_4ZgR0lqN2hBbjQ4MkU/view))
- Early Concept Art From [A Medium Article](https://medium.com/@mackenzieschubert/secret-hitler-illustration-graphic-design-435be3e3586c)

## Usage

On mobile, your own tile looks Liberal (blue) while the eye is released so nearby players can't tell your role. Hold the eye for 0.4 seconds to reveal roles by color: blue for Liberal, orange for Fascist, and red for Hitler. Fascists see the whole team; Hitler sees teammates only in 5–6 player games.

Supported mobile browsers vibrate briefly when you need to act or vote. Keep the game in the foreground and interact with the page first. No installation is required.

After running `yarn install`, you can run the following yarn/npm scripts:

`.yarnrc.yml` blocks dependency install scripts and package versions published less than 7 days ago, so a hijacked release can't run code on your machine before it's caught. If a new dependency needs its install script, allow it with `dependenciesMeta` in `package.json`.

Run `build` to compile the frontend and then `start` to start the server.

`build-dev` builds a development version of the frontend.

`test-front` runs the webpack development server, running on port 8080.

`test-back` runs the backend server in development mode, with nodemon enabled.

- Development mode bypasses some game restrictions: removing the limitations to the # of players and allowing players to be in office subsequent rounds.

IF you want to host the server and static frontend files on different servers:

1. Set the environmental variables DD_SERVER and (optionally) DD_PORT to the IP/URL of the server and the port you want to use.

   - EX: `export DD_SERVER="192.168.2.0"`
   - Default Port: 1945

2. Run `build`

3) Run `start-back` on the server computer.

   - If a custom port was given, DD_PORT must be set on the server computer as well.

4) Serve the compiled files in './dist' from a seperate computer.

## Hosting the backend

The server listens on `127.0.0.1` unless `DD_HOST` says otherwise, so put a TLS reverse proxy such as nginx in front of it and keep port 1945 closed to the internet. Set `DD_HOST=0.0.0.0` only when nothing sits in front of the server.

`deploy/detectivedictator.service` runs the backend under systemd as an unprivileged throwaway user and restarts it if it exits. It expects the repository at `/opt/detectivedictator` and Node 22 or newer at `/opt/node24/bin/node`:

```sh
sudo git clone https://github.com/FinnCowbell/DetectiveDictator.git /opt/detectivedictator
cd /opt/detectivedictator && sudo yarn workspaces focus --production
sudo cp deploy/detectivedictator.service /etc/systemd/system/
sudo systemctl daemon-reload && sudo systemctl enable --now detectivedictator
```
