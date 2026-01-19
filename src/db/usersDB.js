/** @format */

// bsapp/src/db/usersDB.js (UPDATED)

// 💡 Added 'isActive' property to all mock users. Defaulting to true.
export let mockUsers = [
  // User 1 (Standard)
  {
    id: 1,
    username: "user",
    password: "password",
    role: "Standard",
    name: "Regular User",
    email: "user@example.com",
    isActive: true,
  },
  // User 2 (Admin)
  {
    id: 2,
    username: "admin",
    password: "password",
    role: "Admin",
    name: "System Admin",
    email: "admin@example.com",
    isActive: true,
  },
  // User 3 (Standard)
  {
    id: 3,
    username: "editor",
    password: "password",
    role: "Standard",
    name: "Content Editor",
    email: "editor@example.com",
    isActive: true,
  },
  // User 4 (Standard)
  {
    id: 4,
    username: "guest",
    password: "guest",
    role: "Standard",
    name: "Guest Account",
    email: "guest@example.com",
    isActive: false,
  },
];

/**
 * Simulates a database query for a user based on credentials.
 * Only returns users who are *active*.
 * @param {string} username
 * @param {string} password
 * @returns {object|undefined} The user object or undefined if not found or inactive.
 */
export const findUser = (username, password) => {
  return mockUsers.find(
    (u) => u.username === username && u.password === password
  );
};

/**
 * Simulates fetching only users with the role "Standard" from the database.
 * @returns {Array<object>} The array of standard user objects.
 */
export const getStandardUsers = () => {
  // 💡 FIX: Return ALL standard users for the management view.
  return mockUsers.filter((u) => u.role === "Standard");
};

// 🆕 Function to simulate soft delete/undelete feature
/**
 * Toggles the 'isActive' status for a user by their ID (Simulates soft delete/undelete).
 * NOTE: This mutates the global 'mockUsers' array.
 * @param {number} userId - The ID of the user to update.
 * @returns {object|undefined} The updated user object or undefined if not found.
 */
export const toggleUserActiveStatus = (userId) => {
  const user = mockUsers.find((u) => u.id === userId);

  if (user) {
    user.isActive = !user.isActive; // Toggle the soft delete status
    console.log(`User ${userId} isActive status set to: ${user.isActive}`);
    return user;
  }
  return undefined;
};

// Add a new user
/**
 * Simulates adding a new user to the mock database.
 * NOTE: This mutates the global 'mockUsers' array and generates a new ID.
 * @param {object} userData - The new user's data (name, email, username, role).
 * @returns {object} The complete new user object.
 */
export const addUser = (userData) => {
  // 1. Generate a new unique ID (Simple incremental for mock data)
  // Find the max current ID and add 1
  const newId =
    mockUsers.length > 0 ? Math.max(...mockUsers.map((u) => u.id)) + 1 : 1;

  // 2. Create the complete new user object
  const newUser = {
    id: newId,
    password: "password", // Default password for new users
    isActive: true, // New users are active by default
    ...userData,
  };

  // 3. Add the new user to the mock array
  mockUsers.push(newUser);

  console.log(`New user added with ID: ${newId}`);
  return newUser;
};
