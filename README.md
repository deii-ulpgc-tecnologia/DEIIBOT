<div align="center">

<img
  src="https://capsule-render.vercel.app/api?type=waving&color=0:003B70,100:00A8E8&height=220&section=header&text=DEIIBOT&fontSize=70&fontColor=ffffff&animation=fadeIn&fontAlignY=35&desc=The%20Discord%20bot%20for%20the%20EII%20Student%20Delegation&descAlignY=58&descSize=17"
  alt="DEIIBOT — The Discord bot for the EII Student Delegation"
/>

<a href="https://github.com/deii-ulpgc-tecnologia/DEIIBOT">
  <img
    src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=20&duration=3000&pause=1000&color=008BCB&center=true&vCenter=true&width=700&lines=Built+for+the+EII+student+community;Connecting+students+and+representatives;An+open+project+with+room+to+grow"
    alt="Built for the EII student community. Connecting students and representatives."
  />
</a>

<br />

<a href="https://nodejs.org/">
  <img src="https://img.shields.io/badge/Node.js-24_LTS-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js 24 LTS" />
</a>
<a href="https://www.typescriptlang.org/">
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 6" />
</a>
<a href="https://discord.js.org/">
  <img src="https://img.shields.io/badge/discord.js-14-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="discord.js 14" />
</a>
<a href="https://pnpm.io/">
  <img src="https://img.shields.io/badge/pnpm-package_manager-F69220?style=for-the-badge&logo=pnpm&logoColor=white" alt="pnpm" />
</a>

<br />

<a href="#about">About</a> ·
<a href="#getting-started">Getting started</a> ·
<a href="#development">Development</a> ·
<a href="#build-and-production">Build</a> ·
<a href="#troubleshooting">Troubleshooting</a> ·
<a href="#contributors">Contributors</a> ·
<a href="#license">License</a>

</div>

---

## About

**DEIIBOT** is a Discord bot being developed for the Student Delegation of the School of Computer Engineering at the **University of Las Palmas de Gran Canaria**.

The project aims to make the delegation's Discord server more useful for students, student representatives, and delegation members by providing information and automating common tasks.

> [!IMPORTANT]
> **Project status: under development.**
>
> The current implementation can connect to Discord and log its status and errors. The structures for commands, events, buttons, and modals have been outlined, but their loaders are not yet called during startup.
>
> Commands, welcome messages, and the other features listed below are **not yet implemented** in the current repository.

---

## Roadmap

| Feature | Description | Status |
| --- | --- | --- |
| Self-assignable roles | Let members choose roles based on their interests or responsibilities. | Planned |
| FAQ commands | Provide quick answers to frequently asked questions. | Planned |
| University regulations | Make common regulations and academic information easier to find. | Planned |
| Welcome system | Welcome new members with a message or image. | Planned |
| Temporary voice channels | Create voice channels when users join a designated channel. | Planned |
| Minigames | Add games for community members. | Possible future feature |
| Music | Play music in voice channels. | Possible future feature |
| AI integration | Integrate AI-powered features. | Possible future feature |

---

## Technology stack

| Technology | Purpose |
| --- | --- |
| [Node.js](https://nodejs.org/) | JavaScript runtime |
| [TypeScript](https://www.typescriptlang.org/) | Application language |
| [discord.js](https://discord.js.org/) | Discord API integration |
| [pnpm](https://pnpm.io/) | Package manager |
| [tsx](https://tsx.is/) | TypeScript execution during development |
| [tsup](https://tsup.egoist.dev/) | Application build tool |
| [Zod](https://zod.dev/) | Configuration validation |
| [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) | Code linting |
| [Oxfmt](https://oxc.rs/docs/guide/usage/formatter.html) | Code formatting |

---

## Requirements

Before you begin, make sure you have:

- **Node.js 24 LTS**, as specified in the project report.
- **pnpm**, to install the dependencies.
- **Git**, to clone the repository.
- A Discord application and bot created in the [Discord Developer Portal](https://discord.com/developers/applications).
- A Discord server where you have permission to install and test the bot.

Check your installed versions:

```bash
node --version
pnpm --version
git --version
```

If you do not have pnpm installed, follow the [official installation guide](https://pnpm.io/installation).

---

## Getting started

### 1. Clone the repository

```bash
git clone https://github.com/deii-ulpgc-tecnologia/DEIIBOT.git
cd DEIIBOT
```

### 2. Install dependencies

```bash
pnpm install --frozen-lockfile
```

The `--frozen-lockfile` option installs the dependency versions recorded in `pnpm-lock.yaml`.

### 3. Create a Discord application

1. Open the [Discord Developer Portal](https://discord.com/developers/applications).
2. Create a new application.
3. Go to the **Bot** section.
4. Generate or copy your bot token.
5. Enable **Message Content Intent** under privileged gateway intents.

The current client explicitly requests this intent. Check Discord's requirements for privileged intents if your application needs verification.

### 4. Install the bot on a test server

In the Discord Developer Portal:

1. Configure the application installation or OAuth2 settings.
2. Select the `bot` scope.
3. If you plan to develop application commands, also select `applications.commands`.
4. Grant only the permissions required by the features you intend to use.
5. Install the bot on a server where you have permission to add applications.

### 5. Configure the token

Create a file named `.env` in the root of the repository:

```dotenv
TOKEN=your_discord_bot_token
```

Replace `your_discord_bot_token` with your actual bot token.

> [!CAUTION]
> **Keep your token secret.** Never share it or commit it to Git. The repository's `.gitignore` already excludes `.env`. If your token is exposed, reset it in the Discord Developer Portal.

The application calls `loadEnvFile(".env")` when it starts. Therefore, the `.env` file must exist in the current working directory, even if `TOKEN` is already defined as an environment variable.

---

## Development

Run commands from the root of the repository.

<details open>
<summary><strong>Windows</strong></summary>

<br />

```powershell
pnpm dev
```

This script starts the bot using `tsx watch` and restarts the process when files change.

The configured script uses Windows commands such as `cls` and `set`.

</details>

<details>
<summary><strong>macOS and Linux</strong></summary>

<br />

The equivalent watch command is:

```bash
NODE_OPTIONS=--no-warnings NODE_ENV=development pnpm exec tsx watch src/index.ts
```

</details>

If the bot connects successfully, you should see:

```text
Ready! Logged in as YourBotName
```

Press `Ctrl+C` to stop the process.

### Project structure

```text
DEIIBOT/
├── src/
│   ├── config/
│   │   └── handler.ts       # Configuration loading and validation
│   ├── lib/
│   │   └── StringUtils.ts   # String utilities
│   ├── types/               # Types for commands, events, buttons, etc.
│   ├── antiCrash.ts         # Error logging and process shutdown
│   ├── index.ts             # Discord client and application entry point
│   └── settings.json        # Roles, permissions, and channel settings
├── .gitignore
├── LICENSE.md
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
└── tsconfig.json
```

<details>
<summary><strong>Configuration details</strong></summary>

<br />

The `src/settings.json` file contains role and channel IDs associated with the DEII Discord server.

If you intend to use this configuration on another server, update those IDs to match your own server.

The `loadSettings()` function in `src/config/handler.ts` resolves paths relative to the process's current working directory. By default, it looks for `settings.json` there. To load the file included in this repository from the project root, it would need to be called with `src/settings.json`.

The current startup code does **not** call `loadSettings()`. Changing `src/settings.json` alone does not enable any features.

</details>

<details>
<summary><strong>Commands, events, buttons, and modals</strong></summary>

<br />

`src/index.ts` defines methods intended to load modules from `commands`, `events`, `buttons`, and `modals` directories alongside the entry point.

These loaders are not currently invoked during startup. Implementing these features will require connecting the loaders, handling Discord interactions, registering application commands with Discord, and adding the relevant modules.

See `src/types/` for the existing interfaces. When implementing dynamic loading, also verify that the build output preserves the directory structure the loaders expect.

</details>

### Code quality

Check the code with:

```bash
pnpm lint:check
pnpm format:check
pnpm exec tsc --noEmit
```

Apply available automatic fixes with:

```bash
pnpm lint:fix
pnpm format:fix
```

Review the changes produced by automatic fixes before committing them.

> [!NOTE]
> There is currently no test script or test suite included in the repository.

---

## Build and production

Build the project:

```bash
pnpm build
```

Start the built application:

```bash
pnpm start
```

| Command | Action |
| --- | --- |
| `pnpm build` | Runs `tsup src/**/*.ts` |
| `pnpm start` | Runs `node dist/index.js` |

The build output is placed in `dist/`, which is excluded from Git.

Run the application from the project root so it can find `.env`. After building, check that `dist/index.js` exists. If it is missing or module loading fails, inspect the tsup output and the contents of `dist/` before deployment.

---

## Troubleshooting

<details>
<summary><strong>The bot cannot find <code>.env</code> or <code>TOKEN</code></strong></summary>

<br />

- Make sure `.env` exists in the project root.
- Run the application from that directory.
- Check that the file contains a valid `TOKEN` entry.

</details>

<details>
<summary><strong>Discord rejects the login</strong></summary>

<br />

- Verify that the token belongs to the correct bot.
- If necessary, reset the token in the Discord Developer Portal and update `.env`.

</details>

<details>
<summary><strong>Discord reports a privileged intent error</strong></summary>

<br />

Enable **Message Content Intent** in the Developer Portal and check the requirements that apply to your application.

</details>

<details>
<summary><strong>The bot connects but does not respond to commands</strong></summary>

<br />

Command registration and interaction handling have not yet been implemented. The existing loaders are also not called during startup.

</details>

<details>
<summary><strong>The configuration file cannot be found</strong></summary>

<br />

`loadSettings()` resolves its path relative to the current working directory. If running from the project root, pass `src/settings.json` to load the configuration file included in the repository.

</details>

<details>
<summary><strong>Inspecting errors and warnings</strong></summary>

<br />

The console displays connection messages and errors. `src/antiCrash.ts` also registers handlers for client errors, disconnects, warnings, and uncaught exceptions.

The configured development script suppresses Node.js warnings with `--no-warnings`. To investigate them, run:

```bash
pnpm exec tsx watch src/index.ts
```

</details>

<details>
<summary><strong>Using the Node.js debugger</strong></summary>

<br />

Start the application with the Node.js inspector:

```bash
node --inspect-brk --import tsx src/index.ts
```

Then attach a compatible debugger. The process pauses at startup until the debugger connects.

</details>

---

## Contributing

Contributions, suggestions, and issue reports are welcome.

1. Open an issue to describe a bug or propose an improvement.
2. Create a branch for your changes.
3. Make and review your changes.
4. Run the relevant checks.
5. Open a pull request.

Before contributing, please review the contribution terms in the [project license](LICENSE.md).

---

## Contributors

Thanks to everyone who contributes to DEIIBOT.

<a href="https://github.com/deii-ulpgc-tecnologia/DEIIBOT/graphs/contributors">
  <img
    src="https://contrib.rocks/image?repo=deii-ulpgc-tecnologia/DEIIBOT"
    alt="DEIIBOT contributors"
  />
</a>

---

## License

This project is distributed under a **custom source-available license for educational use**.

Commercial use and other uses outside the license require prior written authorization from the Delegation.

Read the full terms in [LICENSE.md](LICENSE.md).


---

<div align="center">

**EII Student Delegation · University of Las Palmas de Gran Canaria**

<img
  src="https://capsule-render.vercel.app/api?type=waving&color=0:003B70,100:00A8E8&height=110&section=footer"
  alt=""
/>

</div>