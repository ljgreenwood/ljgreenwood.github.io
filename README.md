# Retro site template (Vite + TypeScript)

A static, early-2000s portal-style page: lilac background, red heading bars,
three columns, tiny Verdana text.

## Run it
    npm install
    npm run dev       # local preview
    npm run build     # outputs static files to dist/ (host anywhere)

## Where to change things
| What                  | File             |
|-----------------------|------------------|
| **All colors**        | `src/theme.css`  |
| Text, menus, links    | `src/content.ts` |
| Layout and spacing    | `src/style.css`  |
| HTML building blocks  | `src/render.ts`  |

`src/theme.css` is split into 14 numbered, commented groups, each saying
which part of the page it controls.
