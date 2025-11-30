/**
 * Sistema de permisos y roles para admin
 */
const db = require('./database');

// Roles predefinidos con permisos
const ROLES = {
  owner: {
    name: 'owner',
    permissions: ['admin.ban', 'admin.unban', 'admin.kick', 'admin.mute', 'admin.stats', 'admin.broadcast', 'admin.manage_admin']
  },
  admin: {
    name: 'admin',
    permissions: ['admin.ban', 'admin.unban', 'admin.kick', 'admin.mute', 'admin.stats', 'admin.broadcast']
  },
  moderator: {
    name: 'moderator',
    permissions: ['admin.kick', 'admin.mute', 'admin.stats']
  },
  user: {
    name: 'user',
    permissions: []
  }
};

// ID del owner (cambia según plataforma)
const OWNER_ID = process.env.BOT_OWNER_ID || '000000000000000';

function hasPermission(userId, permission) {
  const user = db.getUser(userId);
  if (!user) return false;

  // Owner siempre tiene permisos
  if (userId === OWNER_ID) return true;

  const role = user.role || 'user';
  const roleData = ROLES[role];
  if (!roleData) return false;

  return roleData.permissions.includes(permission);
}

function isAdmin(userId) {
  return hasPermission(userId, 'admin.ban') || userId === OWNER_ID;
}

function isOwner(userId) {
  return userId === OWNER_ID;
}

function setRole(userId, role) {
  if (!ROLES[role]) throw new Error(`Rol "${role}" no existe`);
  db.updateUser(userId, { role, roleSetAt: Date.now() });
  return db.getUser(userId);
}

function getRole(userId) {
  const user = db.getUser(userId);
  return user?.role || 'user';
}

function listAdmins(chatId = null) {
  const users = db.getAllUsers();
  const admins = {};
  for (const [userId, user] of Object.entries(users)) {
    if (user.role && ROLES[user.role].permissions.length > 0) {
      admins[userId] = { role: user.role, setAt: user.roleSetAt };
    }
  }
  return admins;
}

module.exports = {
  hasPermission,
  isAdmin,
  isOwner,
  setRole,
  getRole,
  listAdmins,
  ROLES,
  OWNER_ID
};
