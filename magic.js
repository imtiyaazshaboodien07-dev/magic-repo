document.addEventListener("DOMContentLoaded", () => {

let cauldron = [];
const createdSpells = [];

const generateButton = document.getElementById("generateButton");
const resetButton = document.getElementById("resetButton");
const spellOutput = document.getElementById("spellArea");
const ingredientButtons = document.querySelectorAll(".ingredient-card button");

const showSpellbook = document.getElementById("showSpellbook");
const closeSpellbook = document.getElementById("closeSpellbook");
const spellbookPopup = document.getElementById("spellbookPopup");
const spellBookList = document.getElementById("spellBookList");

// 🧪 Known spells (order does NOT matter anymore!)
const spellBook = {
    "Dragon Scale + Phoenix Feather": "Infernal Rebirth, allows user to take any amount of damage and recover.",
    "Black Pearl + Bio Toxin": "Abyssal Rot, Cursing spell that causes victims flesh to rot away",
    "Unicorn Horn + Crystal": "Radiant Purification, Purifcation spell that cleanses any curse",
    "Spider Venom + Leech Blood": "Blood Web, Encases victims in an unbreakable web of blood and silk.",
    "Shark Tooth + Griffin Talon": "Tidal Tornado, Forces victims to be drowned and have the air in the airy replaced with a cursed water like substance",
    "Crystal Talon + Phoenix Feather": "Prism Fire, A rainbow like fire that purges all enemies who seeks to harm caster.",
    "Vampire Heart + Black Pearl": "Midnight Thirst, A curse that causes victims to rip open there body and spill all there blood",
    "Human Cortex + Corrupted Nodule": "Mind Shatter, Breaks victims mind beyond the point of recovery",
    "Troll Tusk + Bio Toxin": "Rotting Rage,Allows user to be thrown into a rage with enough power to crush mountains",
    "Unicorn Horn + Dragon Scale + Crystal": "Arcane Trinity Surge, It burns all in its path with a ethereal beauty",
    "Bio Toxin + Black Pearl + Spider Venom": "Venomous Triad, Covers victims in a poison that eats away at his life force",
    "Human Cortex + Vampire Heart + Corrupted Nodule": "Unyielding Zombiefication, Allows caster to raise the dead at the cost of their humanity",
};

// ⭐ New function: order-independent matching
function findSpell(cauldron) {
    const cauldronSet = new Set(cauldron.map(i => i.toLowerCase()));

    for (const recipe of Object.keys(spellBook)) {
        const ingredients = recipe.split(" + ").map(i => i.toLowerCase());
        const recipeSet = new Set(ingredients);

        if (recipeSet.size === cauldronSet.size &&
            [...recipeSet].every(item => cauldronSet.has(item))) {
            return spellBook[recipe];
        }
    }
    return null;
}

// 🔮 Ingredient selection
ingredientButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const ingredient = btn.parentElement.getAttribute("data-name");
        if(cauldron.length >= 3) return;
        if(cauldron.includes(ingredient)) return;
        cauldron.push(ingredient);
        spellOutput.textContent = `Ingredients: ${cauldron.join(", ")}`;
    });
});

// 🧙‍♂️ Spell creation (unchanged visuals + new matching logic)
generateButton.addEventListener("click", () => {
    if (cauldron.length === 0) {
        spellOutput.textContent = "No ingredients added!";
        return;
    }

    let countdown = 3;
    spellOutput.textContent = `Creating spell in ${countdown}...`;

    const interval = setInterval(() => {
        countdown--;
        if (countdown > 0) {
            spellOutput.textContent = `Creating spell in ${countdown}...`;
        } else {
            clearInterval(interval);

            const foundSpell = findSpell(cauldron);

            if(foundSpell) {
                spellOutput.textContent = `${foundSpell}!`;
                const sortedName = [...cauldron].sort().join(" + ");
                createdSpells.push(`${sortedName} → ${foundSpell}`);
                updateSpellbook();
            } else {
                spellOutput.textContent = "No known spell can be created.";
            }

            createSparkles();
            cauldron = [];
        }
    }, 1000);
});

resetButton.addEventListener("click", () => { 
    cauldron = []; 
    spellOutput.textContent = "Cauldron cleansed."; 
});

// 📜 Spellbook popup
showSpellbook.addEventListener("click", () => spellbookPopup.classList.add("active"));
closeSpellbook.addEventListener("click", () => spellbookPopup.classList.remove("active"));

// 📖 Refresh spell list
function updateSpellbook() {
    spellBookList.innerHTML = "";
    if (createdSpells.length === 0) {
        spellBookList.innerHTML = "<li>No spells created yet.</li>";
        return;
    }
    createdSpells.forEach(spell => {
        const li = document.createElement("li");
        li.textContent = spell;
        spellBookList.appendChild(li);
    });
}

// ✨ Sparkles animation
function createSparkles() {
    const boxRect = spellOutput.getBoundingClientRect();
    for(let i=0;i<15;i++){
        const sparkle = document.createElement("div");
        sparkle.classList.add("sparkle");
        sparkle.style.left = Math.random() * boxRect.width + "px";
        sparkle.style.top = Math.random() * boxRect.height + "px";
        spellOutput.appendChild(sparkle);
        setTimeout(()=>sparkle.remove(),1000);
    }
}
});
