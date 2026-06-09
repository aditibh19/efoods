import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/SideBar';
import API from '../../utils/api';
import { Pencil, Trash, Mail, Phone, MapPin, Info, Store, Coins, Calendar, Clock, Award, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Restaurant() {
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchMyRestaurant();
  }, []);

  const fetchMyRestaurant = async () => {
    try {
      const res = await API.get('/restaurants/me', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRestaurant(res.data);
    } catch (err) {
      console.error('Error fetching restaurant:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete your restaurant?')) {
      try {
        await API.delete(`/restaurants/${restaurant._id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        alert('Restaurant deleted successfully');
        localStorage.removeItem('token');
        navigate('/');
      } catch (err) {
        console.error(err);
        alert('Error deleting restaurant');
      }
    }
  };

  const handleToggleAvailability = async () => {
    try {
      const updated = await API.put(
        `/restaurants/${restaurant._id}/availability`,
        { isAvailable: !restaurant.isAvailable },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setRestaurant(updated.data);
    } catch (err) {
      console.error('Error updating availability:', err);
      alert('Failed to update availability status');
    }
  };

  const handleEdit = () => {
    navigate(`/restaurant-edit/${restaurant._id}`);
  };

  if (loading) return <div className="p-6">Loading...</div>;

  if (!restaurant) {
    return (
      <div className="p-6">
        <h2>No restaurant found</h2>
        <button onClick={() => navigate('/restaurant/create')}>
          Create Restaurant
        </button>
      </div>
    );
  }

  const getRestaurantImage = () => {
    if (imageError) return 'https://via.placeholder.com/800x400';

    if (restaurant.image && restaurant.image.length > 0) {
      return `http://localhost:5000${restaurant.image[0]}`;
    }

    return 'https://via.placeholder.com/800x400';
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-4">{restaurant.name}</h1>

        <img
          src={getRestaurantImage()}
          onError={() => setImageError(true)}
          alt="restaurant"
          className="w-full h-64 object-cover rounded"
        />

        <p className="mt-3">{restaurant.address}</p>

        <button
          onClick={handleToggleAvailability}
          className="mt-4 bg-green-500 text-white px-4 py-2 rounded"
        >
          Toggle Availability
        </button>

        <button
          onClick={handleEdit}
          className="ml-2 bg-yellow-500 text-white px-4 py-2 rounded"
        >
          Edit
        </button>

        <button
          onClick={handleDelete}
          className="ml-2 bg-red-500 text-white px-4 py-2 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}