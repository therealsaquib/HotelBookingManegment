const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');
const { app } = require('electron');

class Database {
  constructor() {
    this.db = null;
  }

  async initialize() {
    const dbPath = path.join(app.getPath('userData'), 'hotel.db');
    
    this.db = await open({
      filename: dbPath,
      driver: sqlite3.Database
    });

    // Create guests table
    await this.db.exec(`
      CREATE TABLE IF NOT EXISTS guests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT,
        phone TEXT,
        checkIn TEXT,
        checkOut TEXT,
        roomNumber TEXT,
        status TEXT DEFAULT 'checked-in',
        firebaseId TEXT,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log('Database initialized successfully');
  }

  async addGuest(guest) {
    try {
      const result = await this.db.run(
        'INSERT INTO guests (name, email, phone, checkIn, checkOut, roomNumber, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [guest.name, guest.email, guest.phone, guest.checkIn, guest.checkOut, guest.roomNumber, guest.status]
      );
      
      return { success: true, id: result.lastID };
    } catch (error) {
      console.error('Error adding guest:', error);
      return { success: false, error: error.message };
    }
  }

  async getGuests() {
    try {
      const guests = await this.db.all('SELECT * FROM guests ORDER BY createdAt DESC');
      return { success: true, guests };
    } catch (error) {
      console.error('Error getting guests:', error);
      return { success: false, error: error.message };
    }
  }

  async updateGuestStatus(id, status) {
    try {
      await this.db.run(
        'UPDATE guests SET status = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?',
        [status, id]
      );
      return { success: true };
    } catch (error) {
      console.error('Error updating guest status:', error);
      return { success: false, error: error.message };
    }
  }

  async deleteGuest(id) {
    try {
      await this.db.run('DELETE FROM guests WHERE id = ?', [id]);
      return { success: true };
    } catch (error) {
      console.error('Error deleting guest:', error);
      return { success: false, error: error.message };
    }
  }

  async updateFirebaseId(sqliteId, firebaseId) {
    try {
      await this.db.run(
        'UPDATE guests SET firebaseId = ? WHERE id = ?',
        [firebaseId, sqliteId]
      );
      return { success: true };
    } catch (error) {
      console.error('Error updating Firebase ID:', error);
      return { success: false, error: error.message };
    }
  }

  async close() {
    if (this.db) {
      await this.db.close();
    }
  }
}

module.exports = Database; 