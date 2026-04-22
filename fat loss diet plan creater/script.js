document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('diet-form');
    const formSection = document.getElementById('form-section');
    const resultSection = document.getElementById('result-section');
    const regenerateBtn = document.getElementById('regenerate-btn');
    
    // Diet Data
    const vegMeals = {
        breakfast: [
            "Puttu & Kadala Curry (1 portion)",
            "Idiyappam & Veg Stew",
            "Idli (3 nos) & Sambar",
            "Dosa (2 nos) & Coconut Chutney",
            "Appam (2 nos) & Veg Stew",
            "Upma with Banana",
            "Oats Kanjhi"
        ],
        lunch: [
            "Kerala Red Rice (1 cup), Cabbage Thoran, Moru Curry",
            "Kerala Red Rice, Sambar, Beans Mezhukkupuratti",
            "Kerala Red Rice, Parippu Curry, Aviyal",
            "Vegetable Pulao with Raita",
            "Kerala Red Rice, Pulissery, Carrot Thoran",
            "Kerala Red Rice, Sambar, Vendakka Fry",
            "Kerala Red Rice, Kalan, Vazhakka Thoran"
        ],
        dinner: [
            "Chapathi (2 nos) & Mixed Veg Curry",
            "Appam (2 nos) & Kadala Curry",
            "Wheat Dosa (2 nos) & Tomato Chutney",
            "Broken Wheat Upma with Veggies",
            "Oats with low-fat milk and fruits",
            "Chapathi (2 nos) & Dal Tadka",
            "Idiyappam & Cherupayar Curry"
        ]
    };

    const nonVegMeals = {
        breakfast: [
            "Appam (2 nos) & Egg Roast (2 eggs)",
            "Puttu & Mutta Curry",
            "Idiyappam & Chicken Stew",
            "Dosa (2 nos) & Egg Omelette",
            "Idli & Sambar (with 1 boiled egg)",
            "Appam & Chicken Stew",
            "Puttu & Kadala Curry (with 1 boiled egg)"
        ],
        lunch: [
            "Kerala Red Rice (1 cup), Ayala Fish Curry, Thoran",
            "Kerala Red Rice, Kerala Chicken Curry, Moru",
            "Kerala Red Rice, Mathi Peera, Mezhukkupuratti",
            "Chicken Biryani (small portion) with Salad",
            "Kerala Red Rice, Beef Ularthiyathu (small portion), Pulissery",
            "Kerala Red Rice, Meen Vevichathu, Cabbage Thoran",
            "Kerala Red Rice, Chicken Roast, Cucumber Salad"
        ],
        dinner: [
            "Chapathi (2 nos) & Kerala Chicken Curry",
            "Appam (2 nos) & Fish Mappas",
            "Wheat Dosa (2 nos) & Chicken Roast",
            "Chapathi (2 nos) & Egg Curry",
            "Grilled Fish & Green Salad",
            "Idiyappam & Chicken Stew",
            "Chapathi (2 nos) & Meen Pollichathu"
        ]
    };

    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Gather input
        const age = parseInt(document.getElementById('age').value);
        const weight = parseFloat(document.getElementById('weight').value);
        const activity = document.getElementById('activity').value;
        const preference = document.getElementById('preference').value;
        const speed = document.getElementById('speed').value;

        generatePlan(weight, activity, preference, speed);
    });

    regenerateBtn.addEventListener('click', () => {
        resultSection.classList.add('hidden');
        formSection.classList.remove('hidden');
        formSection.classList.add('fade-in');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    function generatePlan(weight, activity, preference, speed) {
        // 1. Calculate Calories
        // Simple heuristic: weight(kg) * 22 for BMR estimate
        let bmrEstimate = weight * 22; 
        
        let activityMultiplier = 1.2;
        if (activity === 'light') activityMultiplier = 1.375;
        if (activity === 'moderate') activityMultiplier = 1.55;
        if (activity === 'very') activityMultiplier = 1.725;

        let maintenanceCalories = bmrEstimate * activityMultiplier;

        let deficit = 0;
        if (speed === 'slow') deficit = 250;
        if (speed === 'normal') deficit = 500;
        if (speed === 'fast') deficit = 750;

        let targetCalories = Math.round(maintenanceCalories - deficit);
        // Ensure healthy minimum
        if (targetCalories < 1200) targetCalories = 1200;

        // 2. Calculate Water Intake
        let waterIntake = weight * 0.033;
        if (activity === 'moderate' || activity === 'very') {
            waterIntake += 0.8;
        }
        waterIntake = waterIntake.toFixed(1);

        // 3. Generate Week Plan
        const weeklyPlanContainer = document.getElementById('weekly-plan');
        weeklyPlanContainer.innerHTML = '';

        const mealDB = preference === 'veg' ? vegMeals : nonVegMeals;
        let allMealsText = "";

        days.forEach(day => {
            const b = getRandomMeal(mealDB.breakfast);
            const l = getRandomMeal(mealDB.lunch);
            const d = getRandomMeal(mealDB.dinner);

            allMealsText += b + " " + l + " " + d + " ";

            const dayCard = document.createElement('div');
            dayCard.className = 'day-card';
            dayCard.innerHTML = `
                <h3>${day}</h3>
                <div class="meal">
                    <div class="meal-time">Breakfast</div>
                    <div class="meal-food">${b}</div>
                </div>
                <div class="meal">
                    <div class="meal-time">Lunch</div>
                    <div class="meal-food">${l}</div>
                </div>
                <div class="meal">
                    <div class="meal-time">Dinner</div>
                    <div class="meal-food">${d}</div>
                </div>
            `;
            weeklyPlanContainer.appendChild(dayCard);
        });

        // 4. Generate Grocery List
        const groceryItems = new Set();
        const text = allMealsText.toLowerCase();

        // Base items for everyone
        groceryItems.add("Cooking Oil (Coconut/Olive)");
        groceryItems.add("Salt & Spices (Pepper, Turmeric, Chili)");
        groceryItems.add("Onions, Tomatoes, Green Chilies");
        groceryItems.add("Ginger & Garlic");

        // Dynamic extraction based on generated meals
        if (text.includes("puttu")) { groceryItems.add("Puttu Podi (Rice Flour)"); groceryItems.add("Grated Coconut"); }
        if (text.includes("kadala")) groceryItems.add("Black Chickpeas (Kadala)");
        if (text.includes("appam") || text.includes("idiyappam")) { groceryItems.add("Appam/Idiyappam Podi"); groceryItems.add("Coconut Milk"); }
        if (text.includes("dosa") || text.includes("idli")) groceryItems.add("Idli/Dosa Batter");
        if (text.includes("sambar")) { groceryItems.add("Toor Dal"); groceryItems.add("Sambar Powder"); groceryItems.add("Mixed Veggies for Sambar"); }
        if (text.includes("egg") || text.includes("mutta")) groceryItems.add("Eggs");
        if (text.includes("chicken")) groceryItems.add("Chicken");
        if (text.includes("fish") || text.includes("meen") || text.includes("ayala") || text.includes("mathi") || text.includes("mappas")) groceryItems.add("Fresh Fish");
        if (text.includes("beef")) groceryItems.add("Beef (Lean cuts)");
        if (text.includes("red rice")) groceryItems.add("Kerala Red Rice (Matta Rice)");
        if (text.includes("chapathi") || text.includes("wheat") || text.includes("upma")) groceryItems.add("Whole Wheat Atta / Broken Wheat");
        if (text.includes("oats")) groceryItems.add("Rolled Oats");
        if (text.includes("stew")) { groceryItems.add("Potato & Carrot"); groceryItems.add("Coconut Milk"); }
        if (text.includes("moru") || text.includes("pulissery") || text.includes("kalan") || text.includes("raita")) groceryItems.add("Yogurt (Curd)");
        if (text.includes("thoran") || text.includes("mezhukkupuratti") || text.includes("cabbage") || text.includes("beans") || text.includes("carrot")) groceryItems.add("Fresh Vegetables (Cabbage/Beans/Carrots)");
        if (text.includes("parippu") || text.includes("dal") || text.includes("cherupayar")) groceryItems.add("Moong Dal / Green Gram");
        if (text.includes("banana")) groceryItems.add("Bananas");
        if (text.includes("fruits")) groceryItems.add("Seasonal Fruits");
        if (text.includes("milk")) groceryItems.add("Low-fat Milk");

        const groceryListEl = document.getElementById('grocery-list');
        groceryListEl.innerHTML = '';
        groceryItems.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            groceryListEl.appendChild(li);
        });

        // 5. Update UI
        document.getElementById('calorie-result').innerText = `${targetCalories} kcal/day`;
        document.getElementById('water-result').innerText = `${waterIntake} L/day`;

        formSection.classList.add('hidden');
        resultSection.classList.remove('hidden');
        resultSection.classList.add('slide-up');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function getRandomMeal(mealArray) {
        return mealArray[Math.floor(Math.random() * mealArray.length)];
    }
});
