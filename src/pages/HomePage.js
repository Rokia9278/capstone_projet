import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
    const [featuredDishes, setFeaturedDishes] = useState([]);
    const [testimonials, setTestimonials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [specialOffer, setSpecialOffer] = useState(null);

    // Charger les données au montage
    useEffect(() => {
        const loadHomePageData = async () => {
            try {
                // Simuler des appels API
                const dishes = await fetchFeaturedDishes();
                setFeaturedDishes(dishes);

                const reviews = await fetchTestimonials();
                setTestimonials(reviews);

                const offer = await fetchSpecialOffer();
                setSpecialOffer(offer);
            } catch (error) {
                console.error('Erreur lors du chargement des données:', error);
            } finally {
                setLoading(false);
            }
        };

        loadHomePageData();
    }, []);

    // Simuler un appel API pour les plats vedettes
    const fetchFeaturedDishes = async () => {
        await new Promise(resolve => setTimeout(resolve, 500));
        return [
            {
                id: 1,
                name: 'Pâtes italiennes',
                description: 'Pâtes fraîches faites maison avec sauce tomate basilic',
                price: 14.90,
                image: '/images/pasta.jpg',
                category: 'Pâtes',
                spicy: false,
                vegetarian: true
            },
            {
                id: 2,
                name: 'Saumon grillé',
                description: 'Saumon frais grillé avec légumes de saison',
                price: 22.90,
                image: '/images/salmon.jpg',
                category: 'Poissons',
                spicy: false,
                vegetarian: false
            },
            {
                id: 3,
                name: 'Pizza Margherita',
                description: 'Pizza traditionnelle avec tomate, mozzarella et basilic',
                price: 13.90,
                image: '/images/pizza.jpg',
                category: 'Pizzas',
                spicy: false,
                vegetarian: true
            },
            {
                id: 4,
                name: 'Tiramisu',
                description: 'Dessert italien traditionnel au café',
                price: 7.90,
                image: '/images/tiramisu.jpg',
                category: 'Desserts',
                spicy: false,
                vegetarian: true
            }
        ];
    };

    // Simuler un appel API pour les avis
    const fetchTestimonials = async () => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return [
            {
                id: 1,
                name: 'Marie Dupont',
                rating: 5,
                comment: "Une expérience culinaire exceptionnelle ! Les pâtes sont faites maison et c'est un régal.",
                date: '2024-02-15',
                avatar: '/avatars/avatar1.jpg'
            },
            {
                id: 2,
                name: 'Jean Martin',
                rating: 5,
                comment: 'Le meilleur restaurant italien de la ville. Service impeccable et plats délicieux.',
                date: '2024-02-10',
                avatar: '/avatars/avatar2.jpg'
            },
            {
                id: 3,
                name: 'Sophie Bernard',
                rating: 4,
                comment: "Ambiance chaleureuse et cuisine authentique. Je recommande vivement la pizza Margherita !",
                date: '2024-02-05',
                avatar: '/avatars/avatar3.jpg'
            }
        ];
    };

    // Simuler une offre spéciale
    const fetchSpecialOffer = async () => {
        await new Promise(resolve => setTimeout(resolve, 200));
        return {
            title: 'Menu Dégustation',
            description: 'Découvrez notre menu spécial en 5 plats avec accord mets et vins',
            price: 45.00,
            originalPrice: 65.00,
            validUntil: '2024-03-31',
            image: '/images/menu-special.jpg'
        };
    };

    if (loading) {
        return (
            <div className="home-loading">
                <div className="spinner"></div>
                <p>Chargement du menu...</p>
            </div>
        );
    }

    return (
        <div className="home-page">
            {/* Section Hero avec carousel */}
            <section className="hero-section">
                <div className="hero-carousel">
                    <div className="carousel-slide active">
                        <div className="hero-content">
                            <h1>Bienvenue au Little Lemon</h1>
                            <p className="hero-tagline">La véritable cuisine italienne au cœur de Paris</p>
                        </div>
                    </div>
                </div>
                <div className="hero-overlay"></div>
            </section>

            {/* Section Offre spéciale */}
            {specialOffer && (
                <section className="special-offer-section">
                    <div className="special-offer-card">
                        <div className="offer-content">
                            <span className="offer-badge">Offre spéciale</span>
                            <h2>{specialOffer.title}</h2>
                            <p>{specialOffer.description}</p>
                            <div className="offer-price">
                                <span className="current-price">{specialOffer.price}€</span>
                                <span className="original-price">{specialOffer.originalPrice}€</span>
                            </div>
                            <p className="offer-validity">Valable jusqu'au {new Date(specialOffer.validUntil).toLocaleDateString('fr-FR')}</p>
                            <button className="btn btn-primary">Profiter de l'offre</button>
                        </div>
                        <div className="offer-image">
                            <img src={specialOffer.image} alt={specialOffer.title} />
                        </div>
                    </div>
                </section>
            )}

            {/* Section Plats vedettes */}
            <section className="featured-dishes-section">
                <div className="section-header">
                    <h2>Nos plats vedettes</h2>
                    <p>Découvrez nos spécialités préparées avec des ingrédients frais</p>
                </div>

                <div className="dishes-grid">
                    {featuredDishes.map(dish => (
                        <div key={dish.id} className="dish-card">
                            <div className="dish-image">
                                <img src={dish.image} alt={dish.name} />
                                {dish.spicy && <span className="dish-tag spicy">🌶️ Épicé</span>}
                                {dish.vegetarian && <span className="dish-tag vegetarian">🥬 Végétarien</span>}
                            </div>
                            <div className="dish-info">
                                <h3>{dish.name}</h3>
                                <p className="dish-description">{dish.description}</p>
                                <div className="dish-footer">
                                    <span className="dish-price">{dish.price}€</span>
                                    <button className="btn-add-to-cart" aria-label="Ajouter au panier">
                                        <span className="cart-icon">🛒</span>
                                        <span className="add-text">Ajouter</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="section-footer">
                    <Link to="/menu" className="btn btn-outline">Voir tout le menu →</Link>
                </div>
            </section>

            {/* Section À propos */}
            <section className="about-section">
                <div className="about-container">
                    <div className="about-content">
                        <h2>Notre histoire</h2>
                        <p className="about-text">
                            Le Little Lemon est né de la passion de la cuisine italienne authentique.
                            Depuis 2010, notre chef Mario prépare des plats traditionnels avec des
                            ingrédients soigneusement sélectionnés, directement importés d'Italie.
                        </p>
                        <p className="about-text">
                            Dans une ambiance chaleureuse et conviviale, nous vous invitons à découvrir
                            les vraies saveurs de l'Italie, des pâtes fraîches faites maison aux pizzas
                            cuites au feu de bois.
                        </p>
                        <div className="about-features">
                            <div className="feature">
                                <span className="feature-icon">👨‍🍳</span>
                                <span>Chef italien</span>
                            </div>
                            <div className="feature">
                                <span className="feature-icon">🥖</span>
                                <span>Produits frais</span>
                            </div>
                            <div className="feature">
                                <span className="feature-icon">🍷</span>
                                <span>Cave à vins</span>
                            </div>
                            <div className="feature">
                                <span className="feature-icon">🏆</span>
                                <span>Certifié bio</span>
                            </div>
                        </div>
                    </div>
                    <div className="about-image">
                        <img src="/images/restaurant-interior.jpg" alt="Intérieur du restaurant Little Lemon" />
                    </div>
                </div>
            </section>

            {/* Section Avis clients */}
            <section className="testimonials-section">
                <div className="section-header">
                    <h2>Ce que disent nos clients</h2>
                    <p>Ils ont aimé leur expérience au Little Lemon</p>
                </div>

                <div className="testimonials-grid">
                    {testimonials.map(testimonial => (
                        <div key={testimonial.id} className="testimonial-card">
                            <div className="testimonial-header">
                                <img
                                    src={testimonial.avatar}
                                    alt={testimonial.name}
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = 'https://via.placeholder.com/50x50?text=User';
                                    }}
                                />
                                <div className="testimonial-info">
                                    <h4>{testimonial.name}</h4>
                                    <div className="testimonial-rating">
                                        {[...Array(5)].map((_, i) => (
                                            <span key={i} className={i < testimonial.rating ? 'star filled' : 'star'}>
                                                ★
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <p className="testimonial-comment">"{testimonial.comment}"</p>
                            <span className="testimonial-date">
                                {new Date(testimonial.date).toLocaleDateString('fr-FR')}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Section Réservation rapide */}
            <section className="quick-booking-section">
                <div className="quick-booking-container">
                    <h2>Prêt à réserver ?</h2>
                    <p>Réservez votre table en quelques clics</p>
                    <div className="booking-stats">
                        <div className="stat-item">
                            <span className="stat-number">5000+</span>
                            <span className="stat-label">Clients satisfaits</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">15</span>
                            <span className="stat-label">Plats signatures</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">4.8</span>
                            <span className="stat-label">Note moyenne</span>
                        </div>
                    </div>
                    <Link to="/bookings" className="btn btn-primary btn-large">
                        Réserver maintenant
                    </Link>
                </div>
            </section>

            {/* Section Newsletter */}
            <section className="newsletter-section">
                <div className="newsletter-container">
                    <h2>Restez informé</h2>
                    <p>Inscrivez-vous à notre newsletter pour recevoir nos offres spéciales</p>
                    <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="email"
                            placeholder="Votre adresse email"
                            className="newsletter-input"
                            aria-label="Adresse email pour la newsletter"
                        />
                        <button type="submit" className="btn btn-primary">S'inscrire</button>
                    </form>
                    <p className="newsletter-disclaimer">
                        En vous inscrivant, vous acceptez de recevoir nos communications.
                        Vous pouvez vous désabonner à tout moment.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default HomePage;