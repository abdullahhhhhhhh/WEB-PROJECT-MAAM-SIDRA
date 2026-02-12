import React, { useState } from 'react';
import './Home.css';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [query, setQuery] = useState(""); // state for search input
  const navigate = useNavigate(); // for routing to search page

  // Function to handle search
  const handleSearch = () => {
    if (query.trim() !== "") {
      navigate(`/search/${query}`); // go to search results page
      setQuery(""); // optional: clear input after search
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault(); // prevent form submit
      handleSearch();
    }
  };

  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
        <div className="container-fluid">
          <Link to={"/"} className="navbar-brand">NewsMonkey</Link>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item"><Link to={"/"} className="nav-link active">Home</Link></li>
              <li className="nav-item"><Link to={"/World"} className="nav-link">World</Link></li>
              <li className="nav-item"><Link to={"/Politics"} className="nav-link">Politics</Link></li>
              <li className="nav-item"><Link to={"/Tech"} className="nav-link">Tech</Link></li>
              <li className="nav-item"><Link to={"/Lifestyle"} className="nav-link">Lifestyle</Link></li>
              <li className="nav-item"><Link to={"/Sports"} className="nav-link">Sports</Link></li>
              <li className="nav-item"><Link to={"/Entertainment"} className="nav-link">Entertainment</Link></li>
            </ul>

            <form className="d-flex" role="search" onSubmit={(e) => e.preventDefault()}>
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={handleKeyPress} // press Enter to search
              />
              <button type="button" className='Searchbtn' onClick={handleSearch}>Search</button>
            </form>
          </div>
        </div>
      </nav>
    </div>
  );
}
