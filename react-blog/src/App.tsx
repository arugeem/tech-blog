import { Routes, Route } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import Home from './pages/Home';
import PostList from './pages/PostList';
import PostDetail from './pages/PostDetail';
import PostForm from './pages/PostForm';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import Archive from './pages/Archive';
import { useAuthStore } from './store/authStore';

function App() {
  const { isAuthenticated } = useAuthStore();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/posts" element={<PostList />} />
      <Route path="/post/:id" element={<PostDetail />} />
      <Route 
        path="/write" 
        element={isAuthenticated ? <PostForm /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/edit/:id" 
        element={isAuthenticated ? <PostForm /> : <Navigate to="/login" />} 
      />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/about" element={<About />} />
      <Route path="/archive" element={<Archive />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
