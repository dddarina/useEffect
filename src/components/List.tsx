import React from 'react';
import { ListProps } from '../types/types';

const List: React.FC<ListProps> = ({ users, selectedUserId, onSelectUser }) => {
  const handleUserClick = (user: ListProps['users'][0]) => {
    onSelectUser(user);
  };

  return (
    <div className="list-container">
      <h2 className="list-title">Users List</h2>
      {users.length === 0 ? (
        <p className="empty-list">No users available</p>
      ) : (
        <ul className="users-list" role="list">
          {users.map(user => (
            <li
              key={user.id}
              className={`user-item ${
                selectedUserId === user.id ? 'user-item--active' : ''
              }`}
              onClick={() => handleUserClick(user)}
              role="listitem"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  handleUserClick(user);
                }
              }}
            >
              {user.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default List;