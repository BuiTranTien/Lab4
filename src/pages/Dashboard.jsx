import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';

function Dashboard() {
  const { data: posts, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts');

  if (loading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Loading posts...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px', color: 'red' }}>
        <h2>Error: {error.message}</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Blog Posts Dashboard</h1>
      <p style={{ color: '#666', marginBottom: '20px' }}>
        Click on any post to view details
      </p>
      <div style={{ 
        display: 'grid', 
        gap: '15px',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))'
      }}>
        {posts && posts.slice(0, 20).map(post => (
          <Link
            key={post.id}
            to={`/dashboard/post/${post.id}`}
            style={{
              textDecoration: 'none',
              color: 'inherit',
              padding: '15px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              backgroundColor: 'white',
              transition: 'box-shadow 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <h3 style={{ marginBottom: '10px', color: '#007bff' }}>
              {post.title}
            </h3>
            <p style={{ 
              color: '#666', 
              fontSize: '14px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical'
            }}>
              {post.body}
            </p>
            <span style={{ 
              fontSize: '12px', 
              color: '#999',
              marginTop: '10px',
              display: 'block'
            }}>
              Post #{post.id}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;