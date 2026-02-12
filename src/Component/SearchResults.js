import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './Home.css';

export default function SearchResults() {
  const { query } = useParams();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('relevancy'); // 'relevancy', 'publishedAt', 'popularity'

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        // Add pageSize to limit results and pageSize=20 for faster loading
        const url = `https://newsapi.org/v2/everything?q=${query}&sortBy=${sortBy}&pageSize=20&page=1&apiKey=${process.env.REACT_APP_NEWS_API_KEY}`;
        
        // Set a timeout to avoid hanging requests
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
        
        const res = await fetch(url, { signal: controller.signal });
        clearTimeout(timeoutId);
        
        if (!res.ok) {
          throw new Error(`API Error: ${res.status}`);
        }
        
        const data = await res.json();
        
        if (data.status === 'error') {
          console.error("API Error:", data.message);
          setArticles([]);
        } else {
          setArticles(data.articles || []);
        }
      } catch (error) {
        console.error("Error fetching news:", error);
        setArticles([]);
      }
      setLoading(false);
    };

    if (query.trim()) {
      fetchNews();
    }
  }, [query, sortBy]);

  if (loading) {
    return (
      <div className="container my-3">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p><strong>Fetching latest news for "</strong>{query}<strong>"...</strong></p>
          <p className="text-muted">This should take a few seconds</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-3">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Search results for: "<strong>{query}</strong>"</h2>
        <div className="sort-container">
          <label htmlFor="sort-select" className="me-2"><strong>Sort by:</strong></label>
          <select 
            id="sort-select"
            className="form-select" 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            style={{ width: '200px' }}
          >
            <option value="relevancy">Relevancy</option>
            <option value="publishedAt">Latest</option>
            <option value="popularity">Popularity</option>
          </select>
        </div>
      </div>

      {articles.length === 0 ? (
        <div className="alert alert-info text-center">
          <p>No results found for "{query}". Try a different search term.</p>
        </div>
      ) : (
        <div>
          <p className="text-muted mb-4">Found {articles.length} articles</p>
          <div className="row">
            {articles.map((article, index) => (
              <div className="col-md-4 mb-4" key={index}>
                <div className="card h-100 search-card">
                  {article.urlToImage ? (
                    <img 
                      src={article.urlToImage} 
                      className="card-img-top search-card-img" 
                      alt={article.title} 
                    />
                  ) : (
                    <div className="card-img-top search-card-img bg-secondary d-flex align-items-center justify-content-center">
                      <span className="text-white">No Image</span>
                    </div>
                  )}
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title search-card-title">{article.title}</h5>
                    <p className="card-text search-card-text flex-grow-1">{article.description || 'No description available.'}</p>
                    <div className="mt-auto">
                      <small className="text-muted d-block mb-2">
                        <strong>{article.source.name}</strong> • {new Date(article.publishedAt).toLocaleDateString()}
                      </small>
                      <a 
                        href={article.url} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="btn btn-sm btn-primary w-100"
                      >
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
