---
title: 'Building a cross-platform Rust application with Tauri and Vue'
description: 'Architecture notes on building a unified reader app across web, desktop, and mobile from a single codebase.'
pubDate: 'Mar 10 2026'
heroImage: 
    src: '/tauri-vue-merged.png'
    alt: 'Tauri and Vue Architecture Diagram'
tags: ['Rust', 'Tauri', 'Architecture', 'Vue']
---


## One codebase to rule them all: Building a cross platform rust application

As an avid novel reader, i've always wanted to write a novel myself to express my incoherent ideas, i've used a few freemium apps, but none really fulfilled all my requirements and i wasn't commited enough to pay the big bucks. Recently i've got some free time on my hand and decided to embark on *Side Project 19999*. I initially started building this solely as a desktop app, but along the way, [Tauri v2](https://tauri.app/) got released which supports mobile development, and i decided to become a bit ambitious about it, If i can build for desktop and mobile, why not the web also, and being the minimalist i am, why not one codebase for everything?

The code repo can be found here: [Github Repository](https://github.com/femiblack/repo)

## How we went about it

My first goal was to visually map out how the different parts of the application relate with each other, for that we first outline  our application components.

1. **Frontend**: Shared responsive presentation layer across website, desktop app and mobile app 
2. **API**: Hosted api server that the website and apps communicate with. 
3. **Tauri**: The tauri backend server which would power the desktop and mobile app.


### API & Tauri
To keep things simple, and also to improve on my Rust understanding, i decided to build the api with rust also, [Axum](https://docs.rs/axum) being my framework of choice. 

Considering that the api and the tauri backend would share some common interfaces i decided to house both projects in a cargo workspace.

My resulting project directory looking similar to this:

```
.
├── app
├── crates/
│   ├── api
│   ├── common
│   └── tauri
├── Cargo.lock
└── Cargo.toml
```

### Frontend

My go-to frontend framework has historically been [Vue](https://vuejs.org/), so i went with that for this project. Vite is the de facto build tool for Vue 3 and that is what is going to enable us to use the same frontend for both our tauri server and our web server.

The trick here is to have two separate vite configuration files, one for tauri and one for the web
```
.
├── app/
│   ├── src/
│   ├── package.json
│   ├── vite.config.web.ts
│   ├── vite.config.tauri.ts
│   └── tauri
└── crates/
```

The web vite config is simplistic and is similar to the default vite config that `create-vite` or `create-vue` would scaffold.

`vite.config.web.ts`
```ts
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  define: {
    __isTauri__: false, // Define a global variable to indicate Tauri environment
  },
});

```

The Tauri config contains a bit more properties, but these are all default properties that come with using the tauri cli

`vite.config.tauri.ts`
```ts
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  define: {
    __isTauri__: false, // Define a global variable to indicate Tauri environment
  },
});

```

And to manage these two config files, we update out `package.json` `scripts ` config to include dev and build commands which point to the relevant vite config file.

```json
  "scripts": {
    "dev:web": "vite --config vite.config.web.ts",
    "dev:tauri": "vite --config vite.config.tauri.ts",
    "build:web": "vite --config vite.config.web.ts",
    "build:tauri": "vite --config vite.config.tauri.ts"
  }
```


By default, the tauri cli looks for the app backend in a `src-tauri/` directory, but it now lives in our cargo workspace, so we need to configure tauri towards the right path by adding a `TAURI_APP_PATH` env. For simplicity, we'll add this to our package.json `scripts.tauri`.

```json
  "scripts": {
    "tauri": "set TAURI_APP_PATH=../crates/tauri && tauri"
  }
```

And on our `crates/tauri/tauri.conf.json`, we'll need to point tauri to the right build and dev commands.

```json
  "build": {
    "beforeBuildCommand": "npm run build:tauri",
    "beforeDevCommand": "npm run dev:tauri",
    "frontendDist": "../app/tauri-dist",
    "devUrl": "http://localhost:1420"
  },
```
<!-- ![Img](/tauri-app-structure-tp.png) -->