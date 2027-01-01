# Hypnotic Elixir

## Main Stack

- OTP
- Phoenix Framework (No LiveView)
- Ash Framework
- `ash_typescript`
- React with TanStack

## Project Scaffolding

```bash

# 1. Back up your existing README.md and .gitignore
cp README.md README.md.bak
cp .gitignore .gitignore.bak

# 2. Generate into the `hypnotic_elixir` subfolder (note the underscore!)
# Because your outer folder uses a hyphen (`hypnotic-elixir`), there is no folder conflict.
mix igniter.new hypnotic_elixir \
--with phx.new \
--with-args="--no-live --no-dashboard" \
--install ash,ash_postgres,ash_typescript

# 3. Move all generated files (including hidden dotfiles like .formatter.exs) into your root
shopt -s dotglob
mv hypnotic_elixir/* .
rmdir hypnotic_elixir
shopt -u dotglob

# 4. Restore your original README.md and merge your custom .gitignore rules
mv README.md.bak README.md
cat .gitignore.bak >> .gitignore && rm .gitignore.bak

# 5. For message: "Blocked 1 postinstall. Run `bun pm untrusted` for details."
bun pm untrusted
bun init

# 6. Install the React + Vite AshTypescript integration and static analysis tools
mix igniter.install ash_typescript --framework react --bundler vite
mix igniter.install credo,dialyxir,sobelow,ex_check

# 7. Generate your initial TypeScript RPC client and types
mix ash.codegen --dev
```

## bun-react-tailwind-shadcn-template

To install dependencies:

```bash
bun install
```

To start a development server:

```bash
bun dev
```

To run for production:

```bash
bun start
```

To type check:

```bash
bun check
```

Run `bun lint` to find problems in the code and `bun fmt` to format it.

This project was created using `bun init` in bun v1.5.0. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
