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

## Frontend & Development Commands

All frontend code and tooling are consolidated inside `assets/` and bundled by Vite (`phoenix_vite`) with Bun:

```bash
# Install Elixir & frontend dependencies, set up DB, and run initial asset build
mix setup

# Start Phoenix (http://localhost:4000) and Vite HMR (http://localhost:5173)
mix phx.server

# Type-check generated AshTypescript RPC client and React components
bun --cwd assets run typecheck

# Build production assets into priv/static/
mix assets.build

# Run project checks (compiler, formatter, credo, dialyzer, sobelow, ex_unit, ash.codegen, tsc)
mix check

# Pre-commit verification
mix precommit
```

## Configuration & Roadmap Notes

- **`ash_typescript` Zod & Phoenix Channels Flags (`config/config.exs`):**
  `generate_zod_schemas` and `generate_phx_channel_rpc_actions` are currently `false` while no Ash domain resources exist yet. Once we add Ash resources and real-time Phoenix Channels in the roadmap, install `zod` in `assets/package.json` and flip `generate_zod_schemas: true` and `generate_phx_channel_rpc_actions: true`.
- **Replacing `daisyUI` Later (`assets/package.json` & `assets/css/app.css`):**
  `daisyui` is kept temporarily so the generated `/ash-typescript` starter demo page (`assets/js/index.tsx`) continues to render cleanly. Once that starter page is replaced with custom Tailwind CSS v4 + Radix UI / shadcn components (`assets/js/components/ui/`), remove `daisyui` from `assets/package.json` and the `@plugin "daisyui"` blocks from `assets/css/app.css`.
