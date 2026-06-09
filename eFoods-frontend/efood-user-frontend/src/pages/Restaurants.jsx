import { useEffect, useState } from 'react';
import axios from 'axios';
import RestaurantCard from '../components/RestaurantCard';

export default function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/restaurants')
      .then(res => {
        setRestaurants(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error:', err);
        setError('Failed to load restaurants');
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center py-20 text-gray-500">Loading...</div>;
  if (error) return <div className="text-center py-20 text-red-500">{error}</div>;

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 to-green-300 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
            Explore Restaurants
          </h1>
          <p className="mt-5 max-w-xl mx-auto text-xl text-gray-500">
            Discover delicious dining options near you
          </p>
        </div>

        {restaurants.length === 0
          ? <p className="text-center text-gray-500">No restaurants found.</p>
          : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {restaurants.map(r => (
                <RestaurantCard key={r._id} restaurant={r} />
              ))}
            </div>
          )
        }
      </div>
    </div>
  );
}