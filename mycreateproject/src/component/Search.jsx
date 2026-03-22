import React, { useState } from "react";
import axios from "axios";
import "./search.css";

function Search() {
  const [keyword, setKeyword] = useState("");
  const [type, setType] = useState("name"); 
  const [result, setResult] = useState([]);

  const searchData = async () => {
    if (!keyword.trim()) {
      setResult([]);
      return;
    }

    try {
      let url = "http://localhost:3000/users";

      if (type === "id") {
        url += `?id=${keyword}`;
      } else {
        url += `?name=${keyword}`;
      }

      const res = await axios.get(url);
      setResult(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="search-page">
      <div className="data">
        <select
          className="select"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="name">Search by Name</option>
          <option value="id">Search by ID</option>
        </select>

        <input
          type="search"
          placeholder={`Enter ${type}`}
          className="key"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button className="button" onClick={searchData}>
          Search
        </button>
      </div>

      <div className="result">
        {result.length === 0 ? (
          <p>No data found</p>
        ) : (
          result.map((user) => (
            <div key={user.id} className="card">
              <p><b>ID:</b> {user.id}</p>
              <p><b>Name:</b> {user.name}</p>
              <p><b>City:</b> {user.city}</p>
              <p><b>Email:</b> {user.email}</p>
              <p><b>Age:</b> {user.age}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Search;

