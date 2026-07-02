import { useNavigate } from 'react-router-dom';
import '../pages/styles/PageNotFound.css';

const PageNotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="not-found-container">
      <h1 className="not-found-code">404</h1>

      <h2 className="not-found-title">Page Not Found</h2>

      <p className="not-found-text">Sorry, the page you are looking for does not exist.</p>

      <button className="home-btn" onClick={() => navigate(-1)}>
        Go Back
      </button>
    </div>
  );
};

export default PageNotFound;
