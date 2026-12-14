export const AboutPage = () => {
    var content = document.getElementById("content");

    content.innerHTML = `
        <div class="about-master-container">
            <div class="about-container">
                <div class="about-text">
                    <span>About Olive & Ember</span>
                    <span>
                        We opened our doors with one simple idea: great food brings people together. Our kitchen cooks with fire, our menu follows the seasons, and our team treats every guest like family.<br><br>
                        Whether it is a quiet dinner for two or a long table of friends, we hope you leave full and already planning your next visit.
                    </span>
                </div>
                <div class="about-pic">
                    Chef or dining room photo
                </div>
            </div>
            <div class="description-grid">
                <div class="desc-cell">
                    <span>
                        Local Ingredients
                    </span>
                    <span>
                        Fresh produce from nearby farms.
                    </span>
                </div>
                <div class="desc-cell">
                    <span>
                        Open Flame
                    </span>
                    <span>
                        Every dish is cooked over wood.
                    </span>
                </div>
                <div class="desc-cell">
                    <span>
                        Warm Welcome
                    </span>
                    <span>
                        Friendly service, every time
                    </span>
                </div>
            </div>
        </div>
    `;
}