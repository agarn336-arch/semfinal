
let cookButton = document.querySelector("#cook");
let clearButton = document.querySelector("#clear");
let recipes = document.querySelector("#recipes");
function addRecipe(name, time, ingredients, instructions) {
    recipes.innerHTML += `
        <div class="recipe">
            <h3>${name}</h3>
            <p>${time} minutes · ${ingredients}</p>
            <details>
                <summary>View recipe</summary>
                <p>${instructions}</p>
            </details>
        </div>
    `;
}
cookButton.addEventListener("click", function () {
    let eggs= document.querySelector("#eggs").checked;
    let bread= document.querySelector("#bread").checked;
    let cheese= document.querySelector("#cheese").checked;
    let milk = document.querySelector("#milk").checked;
    let butter= document.querySelector("#butter").checked;
    let tomatoes= document.querySelector("#tomatoes").checked;
    let onions= document.querySelector("#onions").checked;
    let potatoes= document.querySelector("#potatoes").checked;
    let pasta= document.querySelector("#pasta").checked;
    let rice= document.querySelector("#rice").checked;
    let banana= document.querySelector("#banana").checked;
    let mushrooms= document.querySelector("#mushrooms").checked;
recipes.innerHTML = "";
if (eggs) {
        addRecipe(
            "🍳 Scrambled eggs",
            5,
            "Eggs",
            "Beat the eggs and scramble in a lightly oiled pan until set."
        );
    }
if (bread && cheese) {
        addRecipe(
            "🥪 Grilled cheese",
            10,
            "Bread, cheese",
            "Place cheese between two slices of bread. Toast both sides in a lightly oiled pan."
        );
    }
if (bread && eggs && milk) {
        addRecipe(
            "🍞 French toast",
            10,
            "Bread, eggs, milk",
            "Mix eggs and milk. Dip the bread and pan-fry until golden and cooked through."
        );
    }
if (pasta && tomatoes) {
        addRecipe(
            "🍝 Tomato pasta",
            20,
            "Pasta, tomatoes",
            "Boil the pasta. Sauté chopped tomatoes with oil and seasoning, then mix."
        );
    }
if (rice && eggs && onions) {
        addRecipe(
            "🍚 Egg fried rice",
            15,
            "Rice, eggs, onions",
            "Scramble eggs, sauté onions and stir in freshly cooked rice."
        );
    }
if (potatoes) {
        addRecipe(
            "🥔 Crispy potatoes",
            20,
            "Potatoes",
            "Dice potatoes and fry in oil until golden and tender. Add salt."
        );
    }
if (banana && milk) {
        addRecipe(
            "🥛 Banana smoothie",
            5,
            "Banana, milk",
            "Blend banana and milk until smooth."
        );
    }
if (mushrooms && bread) {
        addRecipe(
            "🍄 Mushroom toast",
            10,
            "Mushrooms, bread",
            "Sauté sliced mushrooms and serve over toasted bread."
        );
    }
if (pasta && butter) {
        addRecipe(
            "🍝 Butter pasta",
            15,
            "Pasta, butter",
            "Boil and drain pasta. Mix with melted butter, salt and pepper."
        );
    }
if (tomatoes && onions) {
        addRecipe(
            "🥗 Tomato salad",
            5,
            "Tomatoes, onions",
            "Chop tomatoes and onions. Mix with salt, pepper and a little oil."
        );
    }
if (eggs && cheese) {
        addRecipe(
            "🍳 Cheese omelette",
            10,
            "Eggs, cheese",
            "Beat the eggs and cook in a pan. Add cheese, fold and cook until set."
        );
    }
if (bread && butter) {
        addRecipe(
            "🍞 Butter toast",
            5,
            "Bread, butter",
            "Toast the bread and spread with butter."
        );
    }
if (pasta && cheese && milk) {
        addRecipe(
            "🧀 Mac and cheese",
            20,
            "Pasta, cheese, milk",
            "Boil the pasta. Warm milk, stir in grated cheese and mix with the pasta."
        );
    }
if (eggs && bread) {
        addRecipe(
            "🥪 Egg sandwich",
            10,
            "Eggs, bread",
            "Fry an egg until cooked through and place between toasted bread slices."
        );
    }
if (mushrooms) {
        addRecipe(
            "🍄 Sautéed mushrooms",
            10,
            "Mushrooms",
            "Slice mushrooms and cook in a little oil until tender."
        );
    }
if (recipes.innerHTML === "") {
        recipes.textContent = "No matching recipes yet. Try another combination.";
    }
});
clearButton.addEventListener("click", function () {
    let ingredients = document.querySelectorAll(".ingredients input");
    for (let i = 0; i < ingredients.length; i++) {
        ingredients[i].checked = false;
    }
    recipes.textContent = "Select your ingredients to discover recipes.";
});
