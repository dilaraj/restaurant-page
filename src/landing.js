export const PageLoad = () => {
    var content = document.getElementById("content");

    content.innerHTML = `
        <div class="hero-text">
            <span class="about-head">wood-fired kitchen</span>
            <h1>Good food, made slowly, shared often.</h1>
            <span class="hero-content">
                Welcome to Olive & Ember, a neighbourhood restaurant where every dish is cooked over open flame with seasonal, local ingredients. Come hungry, stay for dessert, and leave feeling like part of the family.
            </span>
            <div class="btn-container">
                <button class="book-btn">Book a table</button>
                <button class="menu-btn">View the menu</button>
            </div>
        </div>
        <div class="hero-img">
            Restaurant photo
        </div>
        <div class="footer">
            <div class="address">[your address]</div>
            <div class="opening-hrs">[opening hours]</div>
            <div class="phone-num">[phone number]</div>
        </div>
    `;
}