import React, { useState, useReducer, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import Bookings from './pages/Bookings';

// État initial
const initialState = {
  availableTimes: ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'],
  bookings: []
};

// Reducer pour gérer les changements d'état
const timesReducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_TIMES':
      // Mettre à jour les disponibilités basée sur la date
      const date = action.payload;
      // Filtrer les créneaux déjà réservés pour cette date
      const newTimes = initialState.availableTimes.filter(time => {
        const existingBookings = state.bookings.filter(
          booking => booking.date === date && booking.time === time
        );
        return existingBookings.length === 0;
      });
      return {
        ...state,
        availableTimes: newTimes.length > 0 ? newTimes : initialState.availableTimes
      };

    case 'ADD_BOOKING':
      return {
        ...state,
        bookings: [...state.bookings, action.payload]
      };

    case 'UPDATE_FROM_STORAGE':
      return {
        ...state,
        bookings: action.payload
      };

    case 'CANCEL_BOOKING':
      return {
        ...state,
        bookings: state.bookings.filter(booking => booking.id !== action.payload)
      };

    default:
      return state;
  }
};

function App() {
  const [state, dispatch] = useReducer(timesReducer, initialState);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingData, setBookingData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Charger les réservations depuis localStorage au montage
  useEffect(() => {
    try {
      const savedBookings = localStorage.getItem('littleLemonBookings');
      if (savedBookings) {
        const parsedBookings = JSON.parse(savedBookings);
        dispatch({
          type: 'UPDATE_FROM_STORAGE',
          payload: parsedBookings
        });
      }
    } catch (error) {
      console.error('Erreur lors du chargement des réservations:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Sauvegarder les réservations dans localStorage à chaque modification
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('littleLemonBookings', JSON.stringify(state.bookings));
    }
  }, [state.bookings, loading]);

  // Mettre à jour les disponibilités
  const updateTimes = (date) => {
    dispatch({ type: 'UPDATE_TIMES', payload: date });
  };

  // Soumettre une nouvelle réservation
  const submitForm = (formData) => {
    try {
      // Ajouter un ID unique et la date de création
      const newBooking = {
        ...formData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString()
      };

      dispatch({ type: 'ADD_BOOKING', payload: newBooking });
      setBookingData(newBooking);
      setBookingConfirmed(true);

      // Mettre à jour les disponibilités pour la date réservée
      updateTimes(formData.date);

      return true;
    } catch (error) {
      console.error('Erreur lors de la réservation:', error);
      return false;
    }
  };

  // Annuler une réservation
  const cancelBooking = (bookingId) => {
    try {
      dispatch({ type: 'CANCEL_BOOKING', payload: bookingId });

      // Mettre à jour les disponibilités si nécessaire
      const cancelledBooking = state.bookings.find(b => b.id === bookingId);
      if (cancelledBooking) {
        updateTimes(cancelledBooking.date);
      }

      return true;
    } catch (error) {
      console.error('Erreur lors de l\'annulation:', error);
      return false;
    }
  };

  // Réinitialiser l'état de confirmation
  const resetBooking = () => {
    setBookingConfirmed(false);
    setBookingData(null);
  };

  if (loading) {
    return (
      <div className="app-loading">
        <div className="spinner"></div>
        <p>Chargement de l'application...</p>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/bookings"
              element={
                <Bookings
                  availableTimes={state.availableTimes}
                  bookings={state.bookings}
                  updateTimes={updateTimes}
                  submitBooking={submitForm}
                  cancelBooking={cancelBooking}
                  bookingConfirmed={bookingConfirmed}
                  currentBooking={bookingData}
                  resetBooking={resetBooking}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;