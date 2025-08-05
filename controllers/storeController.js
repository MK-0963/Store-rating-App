const Store = require('../models/storeModel');

exports.createStore = async (req, res) => {
  try {
    const { name, email, address, owner_id } = req.body;
    const store = await Store.createStore({ name, email, address, owner_id });
    res.status(201).json(store);
  } catch (error) {
    console.error('Error creating store:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getStores = async (req, res) => {
  try {
    const stores = await Store.getAllStores();
    res.status(200).json(stores);
  } catch (error) {
    console.error('Error fetching stores:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getStoreById = async (req, res) => {
  try {
    const store = await Store.getStoreById(req.params.id);
    if (!store) return res.status(404).json({ message: 'Store not found' });
    res.status(200).json(store);
  } catch (error) {
    console.error('Error fetching store by ID:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.deleteStore = async (req, res) => {
  try {
    const deleted = await Store.deleteStore(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Store not found' });
    res.status(200).json({ message: 'Store deleted successfully' });
  } catch (error) {
    console.error('Error deleting store:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
