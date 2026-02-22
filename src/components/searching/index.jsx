import { useState, useEffect } from "react";


const Search = ({eachCard}) => {




  const [search, setSearch] = useState("");


  // ✅ Filter outside useEffect
  const filteredUsers = eachCard().filter((u) =>
    u.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>React Developer</h1>

      <input
        type="text"
        placeholder="Search job"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredUsers.map((u) => (
          <li key={u.id}>{u.title}</li>
        ))}
      </ul>

    </div>
  );
};

export default Search;
