---
layout: home
title: Recipes
---

<label for="recipe-search">Search recipes</label>
<input id="recipe-search" type="search" placeholder="Search by recipe name" autocomplete="off">

<ul id="recipe-list" aria-live="polite"></ul>

<p id="recipe-empty" hidden>No recipes found.</p>

<script>
  window.recipeIndex = [
    {% assign recipes = site.pages | where_exp: "page", "page.path contains 'data/'" | sort: "title" %}
    {% for recipe in recipes %}
    {
      "title": {{ recipe.title | jsonify }},
      "url": {{ recipe.url | relative_url | jsonify }}
    }{% unless forloop.last %},{% endunless %}
    {% endfor %}
  ];
</script>

<script src="{{ '/assets/search.js' | relative_url }}"></script>
