# Updating the Daily Brief

Set Henry's Dot to update `news/edition.json` at **08:00 and 18:00 Calgary time**. Calgary uses Alberta Time (ABT, UTC−6) year-round as of November 1, 2026. For a UTC scheduler, use 14:00 UTC for the morning edition and 00:00 UTC the following day for the evening edition. Every news card on the site reads this one file. [Government of Alberta time guidance](https://www.alberta.ca/albertas-new-time-system-abt)

## Give this to Dot

> 每天卡尔加里时间 08:00、18:00，为 `Henryshi11/henryshi11.github.io` 更新中英双语 Daily Brief。按 `news/README.md` 核实并选出最重要的四条新闻，写清发生了什么、影响、报道时间和来源。英文与简体中文必须对应同一条新闻。晚报优先补充已有重大事件的新进展；出现更重要的新闻再替换。只改 `news/edition.json`，运行 `node news/validate.mjs`，通过后提交并确认 Pages 部署成功。无法核实四条时保留上一版及其时间。

## Select the four

1. Read the current edition. Check new reporting from primary sources and established newsrooms. Use the original announcement, transcript or decision where available. Verify consequential claims such as a death or the outcome of a hearing before publishing.
2. Rank developments by consequence, reach and what has materially changed. Keep a morning story in the evening if it still belongs in the top four. Keep its `id` when the story develops. Introduce a new ID when a different story takes its place.
3. Write in plain English and natural Simplified Chinese. Both versions must preserve the same facts, figures, uncertainty, and sources. State what happened, who it affects and why. Distinguish a scheduled event from its confirmed outcome. Identify an uncertain impact as a possibility. Put additional context and links in the expanded card.

## Edit the edition

| Field | Contents |
| --- | --- |
| `edition`, `updatedAt` | `morning` or `evening`, and the actual time this edition was verified. |
| `stories` | Four entries, most consequential first. |
| `id`, `topic`, `headline` | Stable lowercase hyphenated ID, a short topic and a specific headline. |
| `summary`, `impact`, `detail` | A brief factual summary, one sentence on the consequence, and additional detail for the expanded card. |
| `zh` | Object containing the same five textual fields `topic`, `headline`, `summary`, `impact`, `detail` in Simplified Chinese. Required for every story. |
| Story `updatedAt` | The time this version of the story was verified. Preserve the timestamp when carrying a story forward without a fresh check. |
| `sources` | At least one entry with publisher `name` and a direct article or announcement `url`. Put the report that establishes the card's development first. The card uses the first precisely timed report when available. |

Use ISO timestamps with an explicit offset or UTC, e.g. `2026-12-02T08:00:00-06:00`. The page displays Calgary time. For a source's `publishedAt`, enter the publisher's precise time when given, use `YYYY-MM-DD` when only the date appears, or omit the field if neither is available. Never invent midnight for a date-only source. Mention the event date in the copy when it differs from the reporting date.

## Check and publish

From the repository root, run `node news/validate.mjs`. To check a draft before replacing the published file, run `node news/validate.mjs path/to/draft.json`. Both commands are read-only. Open the cited links and confirm they support the copy. If four stories cannot be verified, keep the last published edition and its timestamp.

Commit only `news/edition.json` to the current branch used by GitHub Pages. If another update landed meanwhile, read it before retrying. Check that the Pages deployment succeeds and the news page and homepage show the expected edition in both `?lang=en` and `?lang=zh`. The language switch remembers a reader's choice; both languages always read this one file.
