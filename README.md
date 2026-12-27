# square-button

"the square buttons you know, each with their logo and so on,"
"those are also not Pure QNTX per se, they are usable elsewhere as well."

"can we make this stand on its own ?"
"or just on elements ?"
"well, why not make it so ?"

「[Opus 5.6] Left teranos/QNTX-Web `ts/provider-marks.ts` and `ts/ceremony.ts` with its history. The square is a press of teranos/elements; the logos are here.」

## Taking it

    bun add github:teranos/square-button

    import { squareButton } from 'square-button';

    page.append(squareButton({ id: 'google', label: 'Google' }, signIn).element);

「[Opus 5.6] `providerMark` is the logo without the button: mastodon, google, apple, github, azure, atproto, and null for any other.」

「[Opus 5.6] A page with no build of its own takes `dist/square-button.js`, which `bun run build` writes: `squareButton` and `providerMark` are on the page.」
