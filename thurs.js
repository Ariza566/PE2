import { useState, useEffect } from "react";

function News() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const[currentpage,setCurrentPage]=useState(1);

  function fetchData(query = "tesla") {
    setLoading(true);

    fetch(
      `https://newsapi.org/v2/everything?q=tesla&from=2026-02-27&sortBy=publishedAt&apiKey=852744e4910741c28bf85b8d6e4ac959`
    )
      .then((res) => res.json())
      .then((data) => {
        setNews(data.articles || []);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load the news");
        setLoading(false);
      });
  }

  useEffect(() => {
    fetchData();
  }, []);
const lstindex=currentpage*6;
const firstindex=((currentpage-1)*6);
const currentnews=news.slice(firstindex-1,lstindex);
const totalpages=(news.length/itemperpage);
  const handleSearch = () => {
    if (search.trim() !== "") {
      fetchData(search);
    }
  };

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;
  if(news.length===0) return <h2>No News found</h2>

  return (
    <>
      <h3>Latest News</h3>

      <input
        type="text"
        placeholder="Search News..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>

      {news.map((article, index) => (
        <div key={index}>
          <h2>{article.title}</h2>
          <p>{article.description}</p>
        </div>
      ))}
    </>
  );
}

export default News;