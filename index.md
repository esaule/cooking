---
layout: home
title: Recipes
---

{% assign recipes = site.pages | where_exp: "page", "page.path contains 'data/'" | sort: "title" %}

{% for recipe in recipes %}
- [{{ recipe.title }}]({{ recipe.url | relative_url }})
{% endfor %}
