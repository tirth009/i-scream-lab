// STEP 2: Reference HEADER and SECTION
const header = document.querySelector("header");
const section = document.querySelector("section");

// STEP 3a: Create the async populate() function
async function populate() {
    const requestURL = "js/i-scream.json";
  // points to json file
    const request = new Request(requestURL);

    const response = await fetch(request);
    const iceCreamData = await response.json();

    populateHeader(iceCreamData);
    showTopFlavors(iceCreamData);
}

// STEP 3b: Call populate()
populate();

// STEP 9b: Build populateHeader()
function populateHeader(jsonObj) {
    const h1 = document.createElement("h1");
    h1.textContent = jsonObj.companyName;

    const para = document.createElement("p");
    para.textContent = `Head Office: ${jsonObj.headOffice}`;

    header.appendChild(h1);
    header.appendChild(para);
}

// STEP 10b: Build showTopFlavors()
function showTopFlavors(jsonObj) {
    const topFlavors = jsonObj.topFlavors;

    for (let i = 0; i < topFlavors.length; i++) {
        const flavor = topFlavors[i];

        const article = document.createElement("article");
        const h2 = document.createElement("h2");
        const image = document.createElement("img");
        const typePara = document.createElement("p");
        const caloriesPara = document.createElement("p");
        const funFactPara = document.createElement("p");
        const ingredientsList = document.createElement("ul");

        h2.textContent = flavor.name;
        image.src = `images/${flavor.image}`;
        typePara.textContent = `Type: ${flavor.type}`;
        caloriesPara.textContent = `Calories: ${flavor.calories}`;

        // Calorie logic
        let calorieMessage = "";
        if (flavor.calories < 350) {
            calorieMessage = "This is a lighter option — great for everyday snacking.";
        } else if (flavor.calories <= 400) {
            calorieMessage = "A balanced treat — indulgent but not too heavy.";
        } else {
            calorieMessage = "Mega indulgent: probably a once-in-a-while scoop!";
        }

        // Type logic
        let typeMessage = "";
        switch (flavor.type.toLowerCase()) {
            case "sorbet":
                typeMessage = "Super refreshing and fruity.";
                break;
            case "frozen yogurt":
                typeMessage = "Creamy with a tangy twist.";
                break;
            default:
                typeMessage = "Classic creamy comfort dessert.";
                break;
        }

        funFactPara.textContent = `${typeMessage} ${calorieMessage}`;

        // Loop ingredients
        for (let j = 0; j < flavor.ingredients.length; j++) {
            const listItem = document.createElement("li");
            listItem.textContent = flavor.ingredients[j];
            ingredientsList.appendChild(listItem);
        }

        article.appendChild(h2);
        article.appendChild(image);
        article.appendChild(typePara);
        article.appendChild(caloriesPara);
        article.appendChild(funFactPara);
        article.appendChild(ingredientsList);

        section.appendChild(article);
    }
}
