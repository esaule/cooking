(function () {
  "use strict";

  var search = document.getElementById("recipe-search");
  var list = document.getElementById("recipe-list");
  var empty = document.getElementById("recipe-empty");
  var recipes = Array.isArray(window.recipeIndex) ? window.recipeIndex : [];

  function render(query) {
    var normalizedQuery = query.trim().toLocaleLowerCase();
    var matches = recipes.filter(function (recipe) {
      return recipe.title.toLocaleLowerCase().indexOf(normalizedQuery) !== -1;
    });

    list.replaceChildren();
    matches.forEach(function (recipe) {
      var item = document.createElement("li");
      var link = document.createElement("a");
      link.href = recipe.url;
      link.textContent = recipe.title;
      item.appendChild(link);
      list.appendChild(item);
    });

    empty.hidden = matches.length !== 0;
  }

  search.addEventListener("input", function () {
    render(search.value);
  });

  render("");
})();
