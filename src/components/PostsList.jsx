import { useSelector } from 'react-redux';

const PostsList = () => {
  const { users, selectedUserId } = useSelector((state) => state.users);
  const { posts } = useSelector((state) => state.posts);

  if (!selectedUserId) {
    return (
      <div style={styles.empty}>
        <p>👈 Нажмите на пользователя, чтобы увидеть его посты</p>
      </div>
    );
  }

  const selectedUser = users.find((user) => user.id === selectedUserId);
  const userPosts = posts.filter((post) => post.userId === selectedUserId);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>Посты пользователя: {selectedUser?.name}</h2>
        <p>Всего постов: {userPosts.length}</p>
      </div>
      
      <div style={styles.postsList}>
        {userPosts.map((post) => (
          <div key={post.id} style={styles.postCard}>
            <h3 style={styles.postTitle}>{post.title}</h3>
            <p style={styles.postBody}>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    flex: 2,
    padding: '20px',
    overflowY: 'auto',
  },
  empty: {
    flex: 2,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '18px',
    color: '#999',
  },
  header: {
    marginBottom: '20px',
    paddingBottom: '15px',
    borderBottom: '2px solid #007bff',
  },
  postsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  postCard: {
    padding: '15px',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    backgroundColor: 'white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  postTitle: {
    margin: '0 0 10px 0',
    color: '#333',
    fontSize: '18px',
  },
  postBody: {
    margin: 0,
    color: '#666',
    lineHeight: '1.5',
  },
};

export default PostsList;