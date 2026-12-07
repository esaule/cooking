---
name: recipe-markdown
description: Convert pasted web recipes into clean Markdown files containing only the recipe title, ingredients, and instructions; use when the user asks to clean, reorganize, or save a recipe.
---

# Recipe Markdown

When the user provides a recipe copied from a website:

1. Remove navigation, related recipes, author information, ratings, comments, nutrition facts, advertisements, promotional copy, and other content unrelated to preparing the dish.
2. Preserve the recipe's title, ingredient quantities, relevant preparation notes, yield or timing only when useful to making the dish, and cooking instructions.
3. Format the result as Markdown with:
   - a level-one title (`#`)
   - an `## Ingredients` section with a bulleted list
   - an `## Instructions` section with a numbered list
4. Normalize obvious web-copy formatting issues and fix clear typos without changing the recipe's meaning. Do not invent missing ingredients, quantities, or steps.
5. If the user asks to save it, write the Markdown file under the repository's `data/` directory using the filename they specify. If they do not specify a filename, derive a concise lowercase snake_case filename from the dish title.
6. Use the repository's file-editing workflow and verify the saved file exists before reporting completion.

## Recipe metadata

Every recipe Markdown file should begin with YAML front matter containing:

```yaml
---
layout: default
title: Recipe title
type: dessert
language: fr
origin: french
tags: [dessert, chocolate, french]
---
```

Use these fields consistently:

- `layout`: use `default` for recipe pages.
- `title`: the recipe's display title.
- `type`: the broad category, such as `dessert`, `main`, or `baking`.
- `language`: `en` for English or `fr` for French.
- `origin`: the culinary origin, such as `french`, `italian`, `korean`, or `hungarian`.
- `tags`: a short YAML list of useful search and classification keywords, such as the main ingredient, dish style, type, and origin.

Keep metadata values lowercase except for the display `title`. Add front matter before the recipe's level-one heading.

Keep the final response concise and include a link to the saved file when applicable.
