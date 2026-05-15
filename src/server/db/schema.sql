export default {
  schema: {
    users: {
      name: 'users',
      columns: {
        id: {
          name: 'id',
          type: 'integer',
          primaryKey: true,
          autoIncrement: true,
        },
        username: {
          name: 'username',
          type: 'text',
          notNull: true,
          unique: true,
        },
        password_hash: {
          name: 'password_hash',
          type: 'text',
          notNull: true,
        },
        role: {
          name: 'role',
          type: 'text',
          notNull: true,
          default: 'user',
        },
        created_at: {
          name: 'created_at',
          type: 'text',
          notNull: true,
        },
      },
    },
    settings: {
      name: 'settings',
      columns: {
        id: {
          name: 'id',
          type: 'integer',
          primaryKey: true,
          autoIncrement: true,
        },
        user_id: {
          name: 'user_id',
          type: 'integer',
          notNull: true,
          unique: true,
        },
        theme: {
          name: 'theme',
          type: 'text',
          notNull: true,
          default: 'dark',
        },
        language: {
          name: 'language',
          type: 'text',
          notNull: true,
          default: 'en',
        },
        autoplay: {
          name: 'autoplay',
          type: 'integer',
          notNull: true,
          default: 1,
        },
      },
    },
  },
  tables: {
    users: {
      name: 'users',
      columns: {
        id: {
          name: 'id',
          type: 'integer',
          primaryKey: true,
          autoIncrement: true,
        },
        username: {
          name: 'username',
          type: 'text',
          notNull: true,
          unique: true,
        },
        password_hash: {
          name: 'password_hash',
          type: 'text',
          notNull: true,
        },
        role: {
          name: 'role',
          type: 'text',
          notNull: true,
          default: 'user',
        },
        created_at: {
          name: 'created_at',
          type: 'text',
          notNull: true,
        },
      },
    },
    settings: {
      name: 'settings',
      columns: {
        id: {
          name: 'id',
          type: 'integer',
          primaryKey: true,
          autoIncrement: true,
        },
        user_id: {
          name: 'user_id',
          type: 'integer',
          notNull: true,
          unique: true,
        },
        theme: {
          name: 'theme',
          type: 'text',
          notNull: true,
          default: 'dark',
        },
        language: {
          name: 'language',
          type: 'text',
          notNull: true,
          default: 'en',
        },
        autoplay: {
          name: 'autoplay',
          type: 'integer',
          notNull: true,
          default: 1,
        },
      },
    },
  },
}
