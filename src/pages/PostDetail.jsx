import { useParams, Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';

function PostDetail() {
  const { postId } = useParams();
  const { data: post, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`
  );

  if (loading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Loading post...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px' }}>
        <div style={{ color: 'red', marginBottom: '20px' }}>
          <h2>Error: {error.message}</h2>
        </div>
        <Link to="/dashboard" style={{ color: '#007bff' }}>
          ← Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <Link 
        to="/dashboard" 
        style={{ 
          color: '#007bff', 
          textDecoration: 'none',
          marginBottom: '20px',
          display: 'inline-block'
        }}
      >
        ← Back to Dashboard
      </Link>
      
      {post && (
        <div style={{
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: '8px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <div style={{ 
            fontSize: '12px', 
            color: '#999', 
            marginBottom: '10px' 
          }}>
            Post #{post.id} | User ID: {post.userId}
          </div>
          <h1 style={{ 
            marginBottom: '20px',
            color: '#333',
            textTransform: 'capitalize'
          }}>
            {post.title}
          </h1>
          <p style={{ 
            lineHeight: '1.6',
            color: '#666',
            fontSize: '16px'
          }}>
            {post.body}
          </p>
        </div>
      )}
    </div>
  );
}

export default PostDetail;