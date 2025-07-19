import React, { useState, useEffect } from 'react';

function App() {
  const [guests, setGuests] = useState([]);
  const [newGuest, setNewGuest] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    roomNumber: '',
    status: 'checked-in'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load guests on component mount
  useEffect(() => {
    loadGuests();
  }, []);

  const loadGuests = async () => {
    try {
      setLoading(true);
      const result = await window.electronAPI.getGuests();
      
      if (result.success) {
        setGuests(result.guests);
        setError(null);
      } else {
        setError(result.error || 'Failed to load guests');
      }
    } catch (error) {
      console.error('Error loading guests:', error);
      setError('Failed to load guests');
    } finally {
      setLoading(false);
    }
  };

  const addGuest = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      const result = await window.electronAPI.addGuest(newGuest);
      
      if (result.success) {
        setNewGuest({
          name: '',
          email: '',
          phone: '',
          checkIn: '',
          checkOut: '',
          roomNumber: '',
          status: 'checked-in'
        });
        
        // Reload guests to show the new one
        await loadGuests();
        setError(null);
      } else {
        setError(result.error || 'Failed to add guest');
      }
    } catch (error) {
      console.error('Error adding guest:', error);
      setError('Failed to add guest');
    } finally {
      setLoading(false);
    }
  };

  const updateGuestStatus = async (id, status) => {
    try {
      const result = await window.electronAPI.updateGuestStatus(id, status);
      
      if (result.success) {
        // Update local state
        setGuests(prevGuests => 
          prevGuests.map(guest => 
            guest.id === id ? { ...guest, status } : guest
          )
        );
        setError(null);
      } else {
        setError(result.error || 'Failed to update guest status');
      }
    } catch (error) {
      console.error('Error updating guest status:', error);
      setError('Failed to update guest status');
    }
  };

  const deleteGuest = async (id) => {
    if (!window.confirm('Are you sure you want to delete this guest?')) {
      return;
    }

    try {
      const result = await window.electronAPI.deleteGuest(id);
      
      if (result.success) {
        // Remove from local state
        setGuests(prevGuests => prevGuests.filter(guest => guest.id !== id));
        setError(null);
      } else {
        setError(result.error || 'Failed to delete guest');
      }
    } catch (error) {
      console.error('Error deleting guest:', error);
      setError('Failed to delete guest');
    }
  };

  const syncFromFirebase = async () => {
    try {
      setLoading(true);
      const result = await window.electronAPI.syncFromFirebase();
      
      if (result.success) {
        // Reload guests to show synced data
        await loadGuests();
        setError(null);
      } else {
        setError(result.error || 'Failed to sync from Firebase');
      }
    } catch (error) {
      console.error('Error syncing from Firebase:', error);
      setError('Failed to sync from Firebase');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Hotel Management System
        </h1>

        {/* Error Display */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            <strong>Error:</strong> {error}
            <button 
              onClick={() => setError(null)}
              className="float-right font-bold"
            >
              ×
            </button>
          </div>
        )}

        {/* Sync Button */}
        <div className="mb-6 text-center">
          <button
            onClick={syncFromFirebase}
            disabled={loading}
            className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors disabled:opacity-50"
          >
            {loading ? 'Syncing...' : 'Sync from Firebase'}
          </button>
        </div>

        {/* Add Guest Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Add New Guest</h2>
          <form onSubmit={addGuest} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Guest Name"
              value={newGuest.name}
              onChange={(e) => setNewGuest({...newGuest, name: e.target.value})}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              disabled={loading}
            />
            <input
              type="email"
              placeholder="Email"
              value={newGuest.email}
              onChange={(e) => setNewGuest({...newGuest, email: e.target.value})}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={loading}
            />
            <input
              type="tel"
              placeholder="Phone"
              value={newGuest.phone}
              onChange={(e) => setNewGuest({...newGuest, phone: e.target.value})}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={loading}
            />
            <input
              type="date"
              placeholder="Check-in Date"
              value={newGuest.checkIn}
              onChange={(e) => setNewGuest({...newGuest, checkIn: e.target.value})}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={loading}
            />
            <input
              type="date"
              placeholder="Check-out Date"
              value={newGuest.checkOut}
              onChange={(e) => setNewGuest({...newGuest, checkOut: e.target.value})}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={loading}
            />
            <input
              type="text"
              placeholder="Room Number"
              value={newGuest.roomNumber}
              onChange={(e) => setNewGuest({...newGuest, roomNumber: e.target.value})}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={loading}
            />
            <select
              value={newGuest.status}
              onChange={(e) => setNewGuest({...newGuest, status: e.target.value})}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={loading}
            >
              <option value="checked-in">Checked In</option>
              <option value="checked-out">Checked Out</option>
              <option value="pending">Pending</option>
            </select>
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors disabled:opacity-50"
            >
              {loading ? 'Adding...' : 'Add Guest'}
            </button>
          </form>
        </div>

        {/* Guests List */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4">Guests</h2>
          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
              <p className="mt-2 text-gray-600">Loading guests...</p>
            </div>
          ) : guests.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No guests found. Add your first guest above.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full table-auto">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-2 text-left">Name</th>
                    <th className="px-4 py-2 text-left">Email</th>
                    <th className="px-4 py-2 text-left">Phone</th>
                    <th className="px-4 py-2 text-left">Room</th>
                    <th className="px-4 py-2 text-left">Check In</th>
                    <th className="px-4 py-2 text-left">Check Out</th>
                    <th className="px-4 py-2 text-left">Status</th>
                    <th className="px-4 py-2 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {guests.map((guest) => (
                    <tr key={guest.id} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-2 font-medium">{guest.name}</td>
                      <td className="px-4 py-2">{guest.email}</td>
                      <td className="px-4 py-2">{guest.phone}</td>
                      <td className="px-4 py-2">{guest.roomNumber}</td>
                      <td className="px-4 py-2">{guest.checkIn}</td>
                      <td className="px-4 py-2">{guest.checkOut}</td>
                      <td className="px-4 py-2">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          guest.status === 'checked-in' ? 'bg-green-100 text-green-800' :
                          guest.status === 'checked-out' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {guest.status}
                        </span>
                      </td>
                      <td className="px-4 py-2">
                        <select
                          value={guest.status}
                          onChange={(e) => updateGuestStatus(guest.id, e.target.value)}
                          className="border border-gray-300 rounded px-2 py-1 text-sm"
                          disabled={loading}
                        >
                          <option value="checked-in">Checked In</option>
                          <option value="checked-out">Checked Out</option>
                          <option value="pending">Pending</option>
                        </select>
                        <button
                          onClick={() => deleteGuest(guest.id)}
                          disabled={loading}
                          className="ml-2 bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-600 disabled:opacity-50"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App; 