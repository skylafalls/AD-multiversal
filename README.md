# Antimatter Dimensions: Multiversal

This is sky's post-reality mod.

## Run

To run the game locally, you will need to install [Bun](https://bun.sh).

First, run the following command in your terminal (or command line) while being
inside the checked out repository:

```sh
bun install --frozen-lockfile
```

After all the packages are installed, start up the game:

```sh
bun run dev
```

This will make the game served via your localhost, and the playable link will
be displayed in your terminal. The server **doesn't** need to be restarted
after you've made changes - just reload the page (if it doesn't reload automatically).
The server **can** occasionally crash, so check your terminal from time to time and run `dev`
again if needed.

Once done experimenting with changes, or if you only want to run it locally, you can build the app:

```sh
bun run build
```

This will give you a playable game within the `dist` folder, and all you need to do is to open `index.html`.
