import React, { useEffect, useState } from 'react';
import { User } from './types/types';
import { useFetch } from './hooks/useFetch';
import List from './components/List';
import Details from './components/Details';

const USERS_URL = 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/users.json';

const App: React.FC = () => {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const { data: users, loading, error } = useFetch<User[]>(USERS_URL);

  const handleSelectUser = (user: User) => {
    setSelectedUser(user);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Users Dashboard</h1>
      </header>
      
      <main className="app-main">
        {loading ? (
          <div className="loading-container">
            <p>Loading users...</p>
          </div>
        ) : error ? (
          <div className="error-container" role="alert">
            <h2>Error loading users</h2>
            <p>{error}</p>
          </div>
        ) : (
          <div className="content-grid">
            <div className="list-column">
              <List
                users={users || []}
                selectedUserId={selectedUser?.id || null}
                onSelectUser={handleSelectUser}
              />
            </div>
            <div className="details-column">
              <Details info={selectedUser} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;