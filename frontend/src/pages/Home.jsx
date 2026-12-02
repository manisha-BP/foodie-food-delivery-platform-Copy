
import { Link } from "react-router-dom";

function Home() {
    const categories = [
        { name: "Pizza", emoji: "🍕" },
        { name: "Burgers", emoji: "🍔" },
        { name: "Biryani", emoji: "🍛" },
        { name: "Chinese", emoji: "🥡" },
        { name: "Desserts", emoji: "🍰" },
        { name: "Healthy", emoji: "🥗" },
    ];

    const restaurants = [
        {
            name: "The Food Factory",
            cuisine: "North Indian, Chinese",
            rating: "4.5",
            time: "25-30 min",
            emoji: "🍲",
        },
        {
            name: "Pizza Paradise",
            cuisine: "Pizza, Italian",
            rating: "4.3",
            time: "30-35 min",
            emoji: "🍕",
        },
        {
            name: "Burger House",
            cuisine: "Burgers, Fast Food",
            rating: "4.2",
            time: "20-25 min",
            emoji: "🍔",
        },
    ];

    return (
        <div>
            <section className="hero">
                <div className="hero-content">
                    <span className="hero-tag">GOOD FOOD, GOOD MOOD</span>

                    <h1>
                        Delicious food,
                        <br />
                        delivered <span>to your door.</span>
                    </h1>

                    <p>
                        Discover the best restaurants around you.
                        Order your favourites and enjoy every bite!
                    </p>

                    <Link to="/register" className="primary-btn">
                        Order Now →
                    </Link>

                    <div className="hero-stats">
                        <div>
                            <strong>100+</strong>
                            <small>Food choices</small>
                        </div>
                        <div>
                            <strong>30 min</strong>
                            <small>Fast delivery</small>
                        </div>
                        <div>
                            <strong>4.8★</strong>
                            <small>Customer rating</small>
                        </div>
                    </div>
                </div>

                <div className="hero-image">
                    <div className="food-circle">🍔</div>
                    <div className="floating-food food-one">🍕</div>
                    <div className="floating-food food-two">🍟</div>
                    <div className="floating-food food-three">🥤</div>
                </div>
            </section>

            <section className="section" id="categories">
                <div className="section-heading">
                    <div>
                        <span className="section-label">EXPLORE</span>
                        <h2>What's on your mind?</h2>
                    </div>
                </div>

                <div className="category-grid">
                    {categories.map((category) => (
                        <div className="category-card" key={category.name}>
                            <span>{category.emoji}</span>
                            <strong>{category.name}</strong>
                        </div>
                    ))}
                </div>
            </section>

            <section className="section restaurant-section" id="restaurants">
                <span className="section-label">POPULAR NEAR YOU</span>
                <h2>Featured Restaurants</h2>

                <div className="restaurant-grid">
                    {restaurants.map((restaurant) => (
                        <div className="restaurant-card" key={restaurant.name}>
                            <div className="restaurant-image">
                                {restaurant.emoji}
                                <span className="offer-tag">Popular</span>
                            </div>

                            <div className="restaurant-details">
                                <h3>{restaurant.name}</h3>
                                <p>{restaurant.cuisine}</p>
                                <div className="restaurant-meta">
                                    <span>⭐ {restaurant.rating}</span>
                                    <span>🕒 {restaurant.time}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <footer className="footer">
                <h2>Foodie</h2>
                <p>Made with ❤️ for food lovers.</p>
                <small>© 2026 Foodie. All rights reserved.</small>
            </footer>
        </div>
    );
}

export default Home;
