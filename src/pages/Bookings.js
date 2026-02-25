import React, { useState, useEffect } from 'react';
import BookingForm from '../components/BookingForm';
import ConfirmedBooking from '../components/ConfirmedBooking';
import './Bookings.css';

const Bookings = () => {
    const [availableTimes, setAvailableTimes] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedDate, setSelectedDate] = useState('');
    const [bookingConfirmed, setBookingConfirmed] = useState(false);
    const [currentBooking, setCurrentBooking] = useState(null);

    // Charger les réservations depuis localStorage au montage
    useEffect(() => {
        const loadInitialData = async () => {
            try {
                // Simuler un appel API pour récupérer les disponibilités
                const times = await fetchAvailableTimes();
                setAvailableTimes(times);

                // Récupérer les réservations sauvegardées
                const savedBookings = localStorage.getItem('littleLemonBookings');
                if (savedBookings) {
                    setBookings(JSON.parse(savedBookings));
                }
            } catch (err) {
                setError('Erreur lors du chargement des données');
                console.error('Erreur:', err);
            } finally {
                setLoading(false);
            }
        };

        loadInitialData();
    }, []);

    // Sauvegarder les réservations dans localStorage
    useEffect(() => {
        localStorage.setItem('littleLemonBookings', JSON.stringify(bookings));
    }, [bookings]);

    // Simuler un appel API pour récupérer les créneaux disponibles
    const fetchAvailableTimes = async () => {
        // Simulation d'un délai réseau
        await new Promise(resolve => setTimeout(resolve, 500));

        // Créneaux disponibles par défaut
        return ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'];
    };

    // Mettre à jour les créneaux disponibles selon la date
    const updateTimes = async (date) => {
        setSelectedDate(date);
        setLoading(true);

        try {
            // Simuler un appel API pour obtenir les disponibilités pour cette date
            const allTimes = await fetchAvailableTimes();

            // Filtrer les créneaux déjà réservés pour cette date
            const bookedTimes = bookings
                .filter(booking => booking.date === date)
                .map(booking => booking.time);

            const available = allTimes.filter(time => !bookedTimes.includes(time));
            setAvailableTimes(available);
        } catch (err) {
            setError('Erreur lors de la mise à jour des disponibilités');
        } finally {
            setLoading(false);
        }
    };

    // Soumettre une nouvelle réservation
    const submitBooking = async (formData) => {
        try {
            setLoading(true);

            // Simuler un appel API pour sauvegarder la réservation
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Ajouter un ID unique à la réservation
            const newBooking = {
                ...formData,
                id: Date.now().toString(),
                createdAt: new Date().toISOString()
            };

            // Mettre à jour l'état
            setBookings(prev => [...prev, newBooking]);
            setCurrentBooking(newBooking);
            setBookingConfirmed(true);

            // Mettre à jour les disponibilités
            await updateTimes(formData.date);

            return { success: true, booking: newBooking };
        } catch (err) {
            setError('Erreur lors de la réservation');
            return { success: false, error: err };
        } finally {
            setLoading(false);
        }
    };

    // Annuler une réservation
    const cancelBooking = async (bookingId) => {
        try {
            setLoading(true);

            // Simuler un appel API
            await new Promise(resolve => setTimeout(resolve, 500));

            // Supprimer la réservation
            const updatedBookings = bookings.filter(b => b.id !== bookingId);
            setBookings(updatedBookings);

            // Mettre à jour les disponibilités si une date est sélectionnée
            if (selectedDate) {
                await updateTimes(selectedDate);
            }

            return { success: true };
        } catch (err) {
            setError('Erreur lors de l\'annulation');
            return { success: false };
        } finally {
            setLoading(false);
        }
    };

    // Réinitialiser le formulaire
    const resetBooking = () => {
        setBookingConfirmed(false);
        setCurrentBooking(null);
    };

    if (loading && availableTimes.length === 0) {
        return (
            <div className="bookings-loading">
                <div className="spinner"></div>
                <p>Chargement des disponibilités...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bookings-error">
                <h2>Oups ! Une erreur est survenue</h2>
                <p>{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="retry-button"
                >
                    Réessayer
                </button>
            </div>
        );
    }

    return (
        <div className="bookings-page">
            {/* Section Hero */}
            <section className="bookings-hero">
                <div className="hero-content">
                    <h1>Réservez votre table</h1>
                    <p className="hero-subtitle">
                        Découvrez une expérience culinaire unique au Little Lemon
                    </p>
                    <div className="hero-stats">
                        <div className="stat">
                            <span className="stat-value">🌟</span>
                            <span className="stat-label">Cuisine étoilée</span>
                        </div>
                        <div className="stat">
                            <span className="stat-value">🍷</span>
                            <span className="stat-label">Carte des vins</span>
                        </div>
                        <div className="stat">
                            <span className="stat-value">👨‍🍳</span>
                            <span className="stat-label">Chef renommé</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section principale de réservation */}
            <section className="bookings-main">
                <div className="bookings-container">
                    {/* Formulaire de réservation */}
                    <div className="booking-form-wrapper">
                        <h2>Formulaire de réservation</h2>
                        {!bookingConfirmed ? (
                            <BookingForm
                                availableTimes={availableTimes}
                                updateTimes={updateTimes}
                                submitForm={submitBooking}
                            />
                        ) : (
                            <ConfirmedBooking
                                bookingData={currentBooking}
                                onReset={resetBooking}
                            />
                        )}
                    </div>

                    {/* Informations supplémentaires */}
                    <aside className="booking-info">
                        <div className="info-card">
                            <h3>Horaires d'ouverture</h3>
                            <ul className="hours-list">
                                <li><span>Lundi - Jeudi:</span> 12h00 - 22h00</li>
                                <li><span>Vendredi - Samedi:</span> 12h00 - 23h00</li>
                                <li><span>Dimanche:</span> 12h00 - 21h00</li>
                            </ul>
                        </div>

                        <div className="info-card">
                            <h3>Informations pratiques</h3>
                            <ul className="info-list">
                                <li>👥 Groupes jusqu'à 10 personnes</li>
                                <li>♿ Accès handicapés</li>
                                <li>🅿️ Parking gratuit</li>
                                <li>📶 WiFi gratuit</li>
                            </ul>
                        </div>

                        <div className="info-card">
                            <h3>Contact</h3>
                            <address>
                                <p>📍 123 Rue de la Gastronomie</p>
                                <p>75001 Paris, France</p>
                                <p>📞 01 23 45 67 89</p>
                                <p>✉️ reservations@littlelemon.fr</p>
                            </address>
                        </div>

                        {/* Afficher les réservations existantes */}
                        {bookings.length > 0 && (
                            <div className="info-card existing-bookings">
                                <h3>Vos réservations</h3>
                                <div className="bookings-list">
                                    {bookings.slice(-3).reverse().map(booking => (
                                        <div key={booking.id} className="booking-mini-card">
                                            <div className="booking-mini-info">
                                                <span className="booking-mini-date">
                                                    {new Date(booking.date).toLocaleDateString('fr-FR')}
                                                </span>
                                                <span className="booking-mini-time">{booking.time}</span>
                                                <span className="booking-mini-guests">
                                                    {booking.guests} {booking.guests > 1 ? 'personnes' : 'personne'}
                                                </span>
                                            </div>
                                            <button
                                                onClick={() => cancelBooking(booking.id)}
                                                className="cancel-mini-button"
                                                aria-label="Annuler cette réservation"
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </aside>
                </div>
            </section>
        </div>
    );
};

export default Bookings;