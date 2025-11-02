import React, { useState, useEffect } from 'react';
import { Search, Filter, BookOpen, Play, Clock } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const OTT = () => {
  const [activeTab, setActiveTab] = useState('blogs');
  const [blogs, setBlogs] = useState([]);
  const [media, setMedia] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const [blogsRes, mediaRes] = await Promise.all([
        axios.get(`${API}/ott/blogs`),
        axios.get(`${API}/ott/media`)
      ]);
      setBlogs(blogsRes.data.blogs);
      setMedia(mediaRes.data.media);
    } catch (error) {
      console.error('Error fetching content:', error);
    }
  };

  const filteredBlogs = blogs.filter(blog => 
    blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    blog.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredMedia = media.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 gradient-text" style={{ fontFamily: 'Cinzel Display' }} data-testid="ott-title">
            Content Library
          </h1>
          <p className="text-lg text-white/70">Explore curated wellness content</p>
        </div>

        <div className="mb-8 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
            <input type="text" placeholder="Search content..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-3 glass rounded-xl focus:border-[#00FFC6] focus:ring-2 focus:ring-[#00FFC6]/20 outline-none text-white border border-white/10" data-testid="search-input" />
          </div>
          <button className="btn-secondary flex items-center gap-2 px-6">
            <Filter className="w-5 h-5" />
            <span>Filters</span>
          </button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="glass rounded-full p-1 mb-8" data-testid="content-tabs">
            <TabsTrigger value="blogs" className="rounded-full px-6 data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00FFC6] data-[state=active]:to-[#1ED5A6] data-[state=active]:text-[#0A0F0F]" data-testid="blogs-tab">
              Blogs
            </TabsTrigger>
            <TabsTrigger value="media" className="rounded-full px-6 data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00FFC6] data-[state=active]:to-[#1ED5A6] data-[state=active]:text-[#0A0F0F]" data-testid="media-tab">
              Movies & Series
            </TabsTrigger>
          </TabsList>

          <TabsContent value="blogs">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBlogs.map((blog) => (
                <div key={blog.id} className="glass rounded-2xl overflow-hidden card-hover group" data-testid={`blog-${blog.id}`}>
                  <div className="relative h-48 overflow-hidden">
                    <img src={blog.image_url} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute top-4 left-4 badge">{blog.category}</div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: 'Cinzel Display' }}>{blog.title}</h3>
                    <p className="text-white/60 text-sm mb-4">{blog.excerpt}</p>
                    <div className="flex items-center justify-between text-sm text-white/50">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{blog.read_time} min read</span>
                      </div>
                      <button className="text-[#00FFC6] hover:text-[#1ED5A6] transition-colors">Read More →</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="media">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMedia.map((item) => (
                <div key={item.id} className="glass rounded-2xl overflow-hidden card-hover group" data-testid={`media-${item.id}`}>
                  <div className="relative h-48 overflow-hidden">
                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-16 h-16 text-[#00FFC6]" />
                    </div>
                    <div className="absolute top-4 left-4 badge">{item.category}</div>
                    <div className="absolute bottom-4 right-4 bg-black/70 px-2 py-1 rounded text-xs">{item.duration}</div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: 'Cinzel Display' }}>{item.title}</h3>
                    <p className="text-white/60 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default OTT;
