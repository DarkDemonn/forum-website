import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";
import PostCard from "../components/PostCard";
import demoPosts from "../demo/posts";

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTag, setSelectedTag] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const allTags = ['all', 'discussion', 'question', 'showcase', 'help'];

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    API.get('/posts').then(res => {
      if(!mounted) return;
      const data = res.data || [];
      setPosts(data.length ? data : demoPosts);
    }).catch(err => {
      setPosts(demoPosts);
    }).finally(() => {
      setLoading(false);
    });
    return () => { mounted = false };
  }, []);

  const filteredPosts = posts.filter(post => {
    const matchesSearch = searchTerm === '' || 
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTag = selectedTag === 'all' || 
      (post.tags && post.tags.includes(selectedTag));
    
    return matchesSearch && matchesTag;
  });

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/20 to-accent/20 p-8 mb-12">
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent animate-gradient">
            Welcome to ForumX
          </h1>
          <p className="text-xl text-gray-300 mb-6 max-w-2xl">
            Join our community of passionate developers. Share knowledge, ask questions, and grow together.
          </p>
          <Link 
            to="/create" 
            className="inline-flex items-center px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-white font-semibold transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-accent/50"
          >
            Start a Discussion
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 animate-bounce" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
      </div>

      {/* Search and Filter Section */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8 animate-slideUp">
        <div className="relative flex-1 max-w-xl">
          <input
            type="text"
            placeholder="Search discussions..."
            className="w-full px-4 py-3 rounded-lg bg-dark/50 border border-gray-700 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedTag === tag
                  ? 'bg-accent text-white shadow-lg shadow-accent/30 scale-105'
                  : 'bg-dark/50 text-gray-400 hover:bg-dark hover:text-gray-300'
              }`}
            >
              {tag.charAt(0).toUpperCase() + tag.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Posts Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1,2,3,4].map(i => (
            <div key={i} className="animate-pulse">
              <div className="h-48 bg-dark/50 rounded-2xl"></div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Latest Discussions
            </h2>
            <div className="text-sm text-gray-400">
              Showing {filteredPosts.length} discussions
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPosts.map((post, index) => (
              <div key={post._id} 
                className="transform hover:scale-[1.02] transition-all duration-300 animate-slideUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <PostCard post={post} />
              </div>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12 animate-fadeIn">
              <div className="text-6xl mb-4">🤔</div>
              <h3 className="text-xl font-semibold mb-2">No discussions found</h3>
              <p className="text-gray-400">Try adjusting your search or filters</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Home;
