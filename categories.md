---
layout: page
title: Categories
permalink: /categories/
---

{% assign recipes = site.pages | where_exp: "page", "page.path contains 'data/'" | sort: "title" %}
{% assign types = recipes | map: "type" | uniq | sort %}

{% for type in types %}
## {{ type | capitalize }}

<ul>
{% for recipe in recipes %}
{% if recipe.type == type %}
  <li><a href="{{ recipe.url | relative_url }}">{{ recipe.title }}</a></li>
{% endif %}
{% endfor %}
</ul>
{% endfor %}
