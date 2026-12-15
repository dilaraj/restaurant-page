export const ReservePage = () => {
    var content = document.getElementById("content");

    content.innerHTML = `
        <div class="reserve-container">
            <div class="reserve-form">
                <span>Reserve a Table</span>
                <span>Tell us when you would like to visit and we will do the rest</span>
                <form>
                    <label for="name">Your name</label>
                    <input type="text" id="name" name="name">

                    <label for="email">Email</label>
                    <input type="email" id="email" name="email">

                    <span>
                        <label for="date">Date</label>
                        <input type="date" id="date" name="date">

                        <label for="time">Time</label>
                        <input type="time" id="time" name="time">
                    </span>

                    <input type="submit" value="Book">
                </form>
            </div>
            <div class="reserve-rest-info">
                <span>Opening Hours</span>
                <span>[opening hours]</span>

                <span>Find Us</span>
                <span>[your address]</span>

                <span>Call Us</span>
                <span>[phone number]</span>
            </div>
        </div>
    `;
}