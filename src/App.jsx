import UsersList from './components/UsersList';
import PostsList from './components/PostsList';

function App() {
  return (
    <div style={styles.app}>
      <UsersList />
      <PostsList />
    </div>
  );
}

const styles = {
  app: {
    display: 'flex',
    height: '100vh',
    fontFamily: 'Arial, sans-serif',
  },
};

export default App;