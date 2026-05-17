import { useDispatch, useSelector } from 'react-redux';
import { selectUser, clearSelectedUser } from '../store/usersSlice';

const UsersList = () => {
  const dispatch = useDispatch();
  const { users, selectedUserId } = useSelector((state) => state.users);

  const handleUserClick = (userId) => {
    if (selectedUserId === userId) {
      dispatch(clearSelectedUser());
    } else {
      dispatch(selectUser(userId));
    }
  };

  return (
    <div style={styles.container}>
      <h2>Список пользователей</h2>
      <div style={styles.list}>
        {users.map((user) => (
          <div
            key={user.id}
            onClick={() => handleUserClick(user.id)}
            style={{
              ...styles.userCard,
              ...(selectedUserId === user.id ? styles.selected : {}),
            }}
          >
            <h3>{user.name}</h3>
            <p>@{user.username}</p>
            <p style={styles.email}>{user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    flex: 1,
    padding: '20px',
    borderRight: '1px solid #ccc',
    overflowY: 'auto',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  userCard: {
    padding: '15px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s',
    backgroundColor: '#f9f9f9',
  },
  selected: {
    backgroundColor: '#007bff',
    color: 'white',
    borderColor: '#007bff',
  },
  email: {
    fontSize: '12px',
    color: '#666',
  },
};

export default UsersList;