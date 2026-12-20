# Rock Paper Scissors

[**rock-paper-scissors-omega.vercel.app**](https://rock-paper-scissors-omega.vercel.app/)

Play against the computer without an account. Start with Rock, Paper and Scissors, or build your own set of moves. The interface is available in English, Russian and Uzbek.

## How to play

Choose a card to reveal the computer's move and the result. Select **Play again** to start a new round.

Open **Settings** to add, rename or remove moves. New moves get random names. Drag the rows or use the arrow buttons to change their order. Keep an odd number of moves (at least three) and give each one a unique, nonempty name. Select **Save moves**, then **To Game**.

The list wraps around. With `n` moves, each move beats the previous `(n - 1) / 2` moves and loses to the next `(n - 1) / 2`. Matching moves draw.

For example, with five moves in this order, each beats two others.

| Move     | Beats           |
| -------- | --------------- |
| Rock     | Fire, Water     |
| Paper    | Water, Rock     |
| Scissors | Rock, Paper     |
| Fire     | Paper, Scissors |
| Water    | Scissors, Fire  |

## Verify a round

Before you pick a card, the computer chooses a move, generates a fresh key and displays an HMAC-SHA256 value. After the round, select **Verify HMAC** to check the revealed move and key against that value.

To check independently with an HMAC-SHA256 calculator, follow these steps.

1. Copy the HMAC **before** choosing a card.
2. Play a move and copy all 64 characters of the revealed key. Paste them into the calculator as UTF-8 text. Keep Hex input disabled for the key.
3. Open **How to verify independently** and use the exact move name shown there as the UTF-8 message. It may differ from the translated card label.
4. Compare the calculator's hexadecimal result with the HMAC from step 1.

A match confirms that the revealed move and key agree with the earlier HMAC. Round selection and verification run in the browser, so developer tools can expose the computer's choice before you play.

## Run locally

Tested with Node.js 24 and npm 11. Run these commands from the project root and open the local URL printed by Vite.

```sh
npm ci
npm run dev
```

## Game assistant

Open the chat button in the lower right corner to ask about matchups, strategy or HMAC verification. After editing the moves, select **Save moves** before asking about the new rules.

The browser sends each question and the current list of saved move names to `/api/chat`. The server derives the matchups and calls Gemini. For more than 31 moves it sends the ordered list without the full matchup table. Chat history stays in the tab until reload. Each question is independent. The app never adds the hidden move or HMAC key to the request.

### Run the full app locally

The Vite-only command above runs the game UI. To use the assistant, stop that server and run the app through Vercel CLI.

1. Run `npm ci` if you have not installed the dependencies yet.
2. Run `vercel login` and `vercel link` from the project root.
3. Set `GEMINI_API_KEY` in the Vercel project's Development environment. Set it separately for any deployed environments you use. Keep it server-side.
4. Run `vercel dev` and open the URL printed in the terminal.

The assistant accepts up to 500 characters per question and 16 KiB of JSON for move names. The in-memory limit of 12 requests per minute per IP applies independently to each running function instance. The game itself has no such move list limit. Automated tests use simulated Gemini responses and need no API key.

## Checks and builds

| Command                           | Purpose                                                       |
| --------------------------------- | ------------------------------------------------------------- |
| `npm test`                        | Run the Vitest suite                                          |
| `npx playwright install chromium` | Install Chromium before the first browser test run            |
| `npm run e2e`                     | Build the app and run Playwright against a local preview      |
| `npm run lint`                    | Check TypeScript, React and CSS with ESLint and Stylelint     |
| `npm run lint:fsd`                | Check Feature-Sliced Design boundaries with Steiger           |
| `npm run build`                   | Type-check the project and build production assets in `dist/` |
| `npm run preview`                 | Serve the latest production build locally                     |

Set `E2E_BASE_URL` to run Playwright against an existing deployment. The host must serve `index.html` for direct requests to `/settings` so React Router can render the page.

## Tech stack

React with React Compiler, TypeScript and Vite. The UI uses CSS Modules and the Bootstrap grid. React Router handles navigation, i18next provides translations, and `@noble/hashes` computes the HMAC.
