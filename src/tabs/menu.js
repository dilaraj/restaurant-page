export const MenuPage = () => {
    var content = document.getElementById("content");

    const starters = [
        {dish: "Charred Flatbread", desc: "Warm flatbread with olive oil and sea salt.", price: 0.00},
        {dish: "Smoked Tomato Soup", desc: "Slow-roasted tomatoes with fresh basil.", price: 0.00},
        {dish: "Grilled Halloumi", desc: "Served with honey and thyme", price: 0.00},
    ]

    const mains = [
        {dish: "Wood-Fired Chicken", desc: "Herb-marinated, with roasted vegetables.", price: 0.00},
        {dish: "Ember-Grilled Steak", desc: "Served with potatoes and house butter", price: 0.00},
        {dish: "Mushroom Risotto", desc: "Creamy, with seasonal mushrooms", price: 0.00},
    ]

    const desserts = [
        {dish: "Burnt Honey Cheesecake", desc: "Rich and creamy with a caramel top", price: 0.00},
        {dish: "Chocolate Pot", desc: "Dark chocolate with sea salt", price: 0.00},
        {dish: "Seasonal Fruit Crumble", desc: "Warm, with vanilla cream", price: 0.00},
    ]

    content.innerHTML = `
        <div class="menu-container">
            <div class="menu-heading">
                <span>Our Menu</span>
                <span>Seasonal dishes, cooked over open flame</span>
            </div>
            <div class="menu-content">
                <div class="starters col">
                    <span class="menu-section">Starters</span>
                    ${starters
                        .map(item => `
                            <div class="menu-item">
                                <span>
                                    <div class="dish-name">${item.dish}</div>
                                    <div class="dish-price">$${item.price}</div>
                                </span>
                                <div class="dish-desc">${item.desc}</div>
                            </div>
                            `)
                        .join("")}
                </div>
                <div class="mains col">
                    <span class="menu-section">Mains</span>
                    ${mains
                        .map(item => `
                            <div class="menu-item">
                                <span>
                                    <div class="dish-name">${item.dish}</div>
                                    <div class="dish-price">$${item.price}</div>
                                </span>
                                <div class="dish-desc">${item.desc}</div>
                            </div>
                            `)
                        .join("")}
                </div>
                <div class="desserts col">
                    <span class="menu-section">Desserts</span>
                    ${desserts
                        .map(item => `
                            <div class="menu-item">
                                <span>
                                    <div class="dish-name">${item.dish}</div>
                                    <div class="dish-price">$${item.price}</div>
                                </span>
                                <div class="dish-desc">${item.desc}</div>
                            </div>
                            `)
                        .join("")}
                </div>
            </div>
        </div>
    `
}