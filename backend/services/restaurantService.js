/**
 * Restaurant service handles food menus and room service orders.
 * Supports Cloud Firestore and local JSON fallback storage.
 */
const fs = require('fs').promises;
const path = require('path');
const { db, isFirebaseEnabled } = require('../config/firebase');

const menuFilePath = path.join(__dirname, '../menu.json');
const ordersFilePath = path.join(__dirname, '../foodOrders.json');

// Helper data readers
const readLocalData = async (filePath) => {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const writeLocalData = async (filePath, data) => {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
};

/**
 * Auto-seeds the gourmet restaurant menu if empty.
 */
const seedRestaurantMenu = async () => {
  const sampleItems = [
    {
      itemId: "menu-001",
      itemName: "Classic Eggs Benedict",
      category: "Breakfast",
      description: "Poached free-range eggs on toasted brioche with smoked Canadian bacon and rich hollandaise sauce.",
      price: 18,
      image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&q=80&w=600",
      availability: true,
      ingredients: ["Eggs", "Brioche", "Bacon", "Butter", "Lemon"]
    },
    {
      itemId: "menu-002",
      itemName: "Avocado Sourdough Toast",
      category: "Breakfast",
      description: "Smashed Hass avocados on artisanal sourdough, heirloom cherry tomatoes, crumbled feta, and microgreens.",
      price: 16,
      image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=600",
      availability: true,
      ingredients: ["Avocado", "Sourdough", "Tomatoes", "Feta Cheese", "Microgreens"]
    },
    {
      itemId: "menu-003",
      itemName: "Crispy Truffle Calamari",
      category: "Starters",
      description: "Golden fried baby squid seasoned with white truffle oil, sea salt, served with garlic saffron aioli dip.",
      price: 22,
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=600",
      availability: true,
      ingredients: ["Calamari", "Truffle Oil", "Garlic", "Saffron", "Lemon"]
    },
    {
      itemId: "menu-004",
      itemName: "Artisanal Cheese Platter",
      category: "Starters",
      description: "Curated selection of local cheeses, gourmet cured meats, wild honeycomb, fresh figs, and crisp crackers.",
      price: 26,
      image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&q=80&w=600",
      availability: true,
      ingredients: ["Brie", "Prosciutto", "Honeycomb", "Figs", "Crackers"]
    },
    {
      itemId: "menu-005",
      itemName: "Pan-Seared Wagyu Ribeye",
      category: "Main Course",
      description: "Prime Wagyu ribeye steak cooked to medium-rare, truffled potato purée, glazed asparagus, and red wine jus.",
      price: 65,
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600",
      availability: true,
      ingredients: ["Wagyu Beef", "Potato", "Truffles", "Asparagus", "Red Wine"]
    },
    {
      itemId: "menu-006",
      itemName: "Wild Mushroom Risotto",
      category: "Main Course",
      description: "Creamy Arborio rice slowly simmered with porcini and chanterelle mushrooms, aged Parmigiano-Reggiano, and herb oils.",
      price: 32,
      image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=600",
      availability: true,
      ingredients: ["Arborio Rice", "Porcini Mushrooms", "Parmesan Cheese", "Herbs"]
    },
    {
      itemId: "menu-007",
      itemName: "Warm Chocolate Lava Cake",
      category: "Desserts",
      description: "Warm Valrhona chocolate cake with liquid chocolate center, served with Tahitian vanilla bean ice cream.",
      price: 15,
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600",
      availability: true,
      ingredients: ["Valrhona Chocolate", "Sugar", "Butter", "Flour", "Vanilla Ice Cream"]
    },
    {
      itemId: "menu-008",
      itemName: "Rose & Cardamom Iced Latte",
      category: "Beverages",
      description: "Our signature cold-brewed espresso infused with organic rose water syrup and freshly ground cardamom.",
      price: 9,
      image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=600",
      availability: true,
      ingredients: ["Espresso", "Milk", "Rose Syrup", "Cardamom", "Ice"]
    }
  ];

  if (isFirebaseEnabled()) {
    const snap = await db.collection('menuItems').limit(1).get();
    if (snap.empty) {
      console.log('Seeding restaurant menu items to Firestore...');
      const batch = db.batch();
      sampleItems.forEach(item => {
        const ref = db.collection('menuItems').doc(item.itemId);
        batch.set(ref, item);
      });
      await batch.commit();
      console.log('Successfully seeded menu items in Firestore.');
    }
  } else {
    const localMenu = await readLocalData(menuFilePath);
    if (localMenu.length === 0) {
      console.log('Seeding restaurant menu items to local JSON...');
      await writeLocalData(menuFilePath, sampleItems);
      console.log('Successfully seeded menu items in local JSON database.');
    }
  }
};

/**
 * Get all menu items.
 */
const getMenuItems = async () => {
  let menu = [];
  if (isFirebaseEnabled()) {
    const snap = await db.collection('menuItems').get();
    snap.forEach(doc => menu.push(doc.data()));
  } else {
    menu = await readLocalData(menuFilePath);
  }
  return menu;
};

/**
 * Get a menu item by ID.
 */
const getMenuItemById = async (itemId) => {
  if (isFirebaseEnabled()) {
    const doc = await db.collection('menuItems').doc(itemId).get();
    return doc.exists ? doc.data() : null;
  } else {
    const menu = await readLocalData(menuFilePath);
    return menu.find(item => item.itemId === itemId) || null;
  }
};

/**
 * Add a new menu item.
 */
const addMenuItem = async (itemData) => {
  const newItem = {
    itemId: itemData.itemId || `menu-${Date.now()}`,
    itemName: itemData.itemName,
    category: itemData.category,
    description: itemData.description,
    price: Number(itemData.price),
    image: itemData.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600',
    availability: itemData.availability !== false,
    ingredients: itemData.ingredients || []
  };

  if (isFirebaseEnabled()) {
    await db.collection('menuItems').doc(newItem.itemId).set(newItem);
  } else {
    const menu = await readLocalData(menuFilePath);
    menu.push(newItem);
    await writeLocalData(menuFilePath, menu);
  }
  return newItem;
};

/**
 * Update an existing menu item.
 */
const updateMenuItem = async (itemId, updateFields) => {
  if (updateFields.price) {
    updateFields.price = Number(updateFields.price);
  }

  if (isFirebaseEnabled()) {
    await db.collection('menuItems').doc(itemId).update(updateFields);
    const updatedDoc = await db.collection('menuItems').doc(itemId).get();
    return updatedDoc.data();
  } else {
    const menu = await readLocalData(menuFilePath);
    const idx = menu.findIndex(item => item.itemId === itemId);
    if (idx === -1) throw new Error('Menu item not found');
    
    menu[idx] = { ...menu[idx], ...updateFields };
    await writeLocalData(menuFilePath, menu);
    return menu[idx];
  }
};

/**
 * Delete a menu item.
 */
const deleteMenuItem = async (itemId) => {
  if (isFirebaseEnabled()) {
    await db.collection('menuItems').doc(itemId).delete();
  } else {
    const menu = await readLocalData(menuFilePath);
    const filtered = menu.filter(item => item.itemId !== itemId);
    await writeLocalData(menuFilePath, filtered);
  }
  return { itemId, success: true };
};

/**
 * Create a new room service food order.
 */
const createFoodOrder = async (orderData) => {
  const newOrder = {
    orderId: `order-${Date.now()}`,
    customerId: orderData.customerId,
    customerName: orderData.customerName,
    roomNumber: orderData.roomNumber,
    items: orderData.items || [],
    quantity: orderData.items.reduce((sum, item) => sum + item.quantity, 0),
    totalAmount: Number(orderData.totalAmount),
    orderStatus: 'Pending', // Pending, Preparing, Ready, Delivered, Cancelled
    paymentStatus: orderData.paymentStatus || 'Pending',
    createdAt: new Date().toISOString()
  };

  if (isFirebaseEnabled()) {
    await db.collection('foodOrders').doc(newOrder.orderId).set(newOrder);
  } else {
    const orders = await readLocalData(ordersFilePath);
    orders.push(newOrder);
    await writeLocalData(ordersFilePath, orders);
  }
  return newOrder;
};

/**
 * Get all food orders (for kitchen/staff portals).
 */
const getOrders = async () => {
  let orders = [];
  if (isFirebaseEnabled()) {
    const snap = await db.collection('foodOrders').get();
    snap.forEach(doc => orders.push(doc.data()));
  } else {
    orders = await readLocalData(ordersFilePath);
  }
  return orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

/**
 * Get a specific order by ID.
 */
const getOrderById = async (orderId) => {
  if (isFirebaseEnabled()) {
    const doc = await db.collection('foodOrders').doc(orderId).get();
    return doc.exists ? doc.data() : null;
  } else {
    const orders = await readLocalData(ordersFilePath);
    return orders.find(o => o.orderId === orderId) || null;
  }
};

/**
 * Update the state/status of a food order.
 */
const updateOrderStatus = async (orderId, fields) => {
  // Allow updating status or payment details
  const updateData = {};
  if (fields.orderStatus) updateData.orderStatus = fields.orderStatus;
  if (fields.paymentStatus) updateData.paymentStatus = fields.paymentStatus;

  if (isFirebaseEnabled()) {
    await db.collection('foodOrders').doc(orderId).update(updateData);
    const doc = await db.collection('foodOrders').doc(orderId).get();
    return doc.data();
  } else {
    const orders = await readLocalData(ordersFilePath);
    const idx = orders.findIndex(o => o.orderId === orderId);
    if (idx === -1) throw new Error('Food order not found');

    orders[idx] = { ...orders[idx], ...updateData };
    await writeLocalData(ordersFilePath, orders);
    return orders[idx];
  }
};

/**
 * Get orders placed by a specific customer.
 */
const getOrdersByCustomer = async (customerId) => {
  let orders = [];
  if (isFirebaseEnabled()) {
    const snap = await db.collection('foodOrders').where('customerId', '==', customerId).get();
    snap.forEach(doc => orders.push(doc.data()));
  } else {
    const allOrders = await readLocalData(ordersFilePath);
    orders = allOrders.filter(o => o.customerId === customerId);
  }
  return orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

module.exports = {
  seedRestaurantMenu,
  getMenuItems,
  getMenuItemById,
  addMenuItem,
  updateMenuItem,
  deleteMenuItem,
  createFoodOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  getOrdersByCustomer
};
