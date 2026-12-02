# Henry Shi

My personal site in Calgary, with selected work, practical resources and a daily news brief.

[Open the portfolio](https://henryshi11.github.io/)

## Work

The public catalogue lives in `src/projects.js`. The homepage links to the illustrated work catalogue, resource collections and current news edition.

The resource directory lives in `resources/`. It links to benefit guides, third-party tools and copyable prompts. The Canadian student guide is part of Benefits.

## Daily brief

The homepage, portfolio and resource pages read the same four stories from `news/edition.json`. The [editor guide](news/README.md) contains the morning and evening handoff, the data format and the validation command.

## Run locally

Serve the directory with a static HTTP server. No build step is required. The site uses hash routes for its work catalogue and regular URLs for its resource guides.
