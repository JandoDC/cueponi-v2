const { useState, useEffect } = React;

// Initial sample data - this will be replaced by resources.json
const initialResources = [
    { 
        id: 1, 
        name: 'Savee', 
        category: 'inspiration', 
        url: 'https://savee.it', 
        thumbnail: 'assets/thumbnails/savee.jpg',
        preview: '📌' 
    },
    { 
        id: 2, 
        name: 'hue.tools', 
        category: 'colors', 
        url: 'https://hue.tools', 
        thumbnail: 'assets/thumbnails/hue-tools.jpg',
        preview: '🎨' 
    },
    { 
        id: 3, 
        name: 'Digital Assets', 
        category: 'assets', 
        url: 'https://digitalassets.com', 
        thumbnail: 'assets/thumbnails/digital-assets.jpg',
        preview: '💎' 
    },
    { 
        id: 4, 
        name: 'colorca', 
        category: 'colors', 
        url: 'https://colorca.org', 
        thumbnail: 'assets/thumbnails/colorca.jpg',
        preview: '🌈' 
    },
    { 
        id: 5, 
        name: 'Figma', 
        category: 'tools', 
        url: 'https://figma.com', 
        thumbnail: 'assets/thumbnails/figma.jpg',
        preview: '🎯' 
    },
    { 
        id: 6, 
        name: 'Dribbble', 
        category: 'inspiration', 
        url: 'https://dribbble.com', 
        thumbnail: 'assets/thumbnails/dribbble.jpg',
        preview: '🏀' 
    },
];

// Admin credentials - change these for security
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin';

function CueponiApp() {
    const [resources, setResources] = useState(() => {
        const saved = localStorage.getItem('cueponi-resources');
        return saved ? JSON.parse(saved) : initialResources;
    });
    const [currentView, setCurrentView] = useState('home');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loginForm, setLoginForm] = useState({ username: '', password: '' });
    const [searchQuery, setSearchQuery] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});
    const [newResource, setNewResource] = useState({
        name: '',
        category: 'tools',
        url: '',
        thumbnail: '',
        preview: '🔗'
    });

    // Handle browser navigation
    useEffect(() => {
        const handlePopState = () => {
            const path = window.location.hash.replace('#', '') || 'home';
            setCurrentView(path);
        };

        window.addEventListener('popstate', handlePopState);
        
        // Set initial view based on URL hash
        const initialPath = window.location.hash.replace('#', '') || 'home';
        setCurrentView(initialPath);

        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    // Update URL when view changes
    const navigateTo = (view) => {
        setCurrentView(view);
        window.history.pushState(null, '', `#${view}`);
    };

    // Save to localStorage whenever resources change
    useEffect(() => {
        localStorage.setItem('cueponi-resources', JSON.stringify(resources));
    }, [resources]);

    // Load resources from JSON file (optional)
    useEffect(() => {
        fetch('data/resources.json')
            .then(response => response.json())
            .then(data => {
                if (data && data.resources) {
                    setResources(data.resources);
                }
            })
            .catch(error => {
                console.log('Using default resources');
            });
    }, []);

    const handleLogin = (e) => {
        e.preventDefault();
        if (loginForm.username === ADMIN_USERNAME && loginForm.password === ADMIN_PASSWORD) {
            setIsAuthenticated(true);
            navigateTo('admin');
        } else {
            alert('Invalid credentials');
        }
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        navigateTo('home');
        setLoginForm({ username: '', password: '' });
    };

    const handleAddResource = () => {
        if (newResource.name && newResource.url) {
            const resource = {
                ...newResource,
                id: Date.now(),
                thumbnail: newResource.thumbnail || `assets/thumbnails/default.jpg`
            };
            setResources([...resources, resource]);
            setNewResource({ name: '', category: 'tools', url: '', thumbnail: '', preview: '🔗' });
        }
    };

    const handleDeleteResource = (id) => {
        if (confirm('Are you sure you want to delete this resource?')) {
            setResources(resources.filter(r => r.id !== id));
        }
    };

    const handleEditResource = (resource) => {
        setEditingId(resource.id);
        setEditForm(resource);
    };

    const handleUpdateResource = () => {
        setResources(resources.map(r => 
            r.id === editingId ? editForm : r
        ));
        setEditingId(null);
        setEditForm({});
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            // In a real app, you'd upload this to a server
            // For now, we'll use a placeholder
            const fileName = file.name;
            setNewResource({
                ...newResource,
                thumbnail: `assets/thumbnails/${fileName}`
            });
        }
    };

    const filteredResources = resources.filter(resource => {
        const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
        const matchesSearch = resource.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Login View
    if (currentView === 'login') {
        return (
            <div className="login-container">
                <div className="login-box">
                    <img src="assets/logos/cueponi-v.svg" alt="Cueponi" className="login-logo" />
                    
                    <form onSubmit={handleLogin}>
                        <div className="form-group">
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Username"
                                value={loginForm.username}
                                onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <input
                                type="password"
                                className="form-input"
                                placeholder="Password"
                                value={loginForm.password}
                                onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                                required
                            />
                        </div>
                        <button type="submit" className="login-submit">
                            Login
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    // Admin Dashboard
    if (currentView === 'admin' && isAuthenticated) {
        return (
            <>
                <div className="header">
                    <div className="container">
                        <div className="header-content">
                            <div className="logo-section">
                                <div className="logo">
                                    <img src="assets/logos/cueponi-h.svg" alt="Cueponi" />
                                </div>
                            </div>
                            <div className="header-actions">
                                <div className="user-info">Welcome, Jando</div>
                                <button onClick={handleLogout} className="logout-btn">Log Out</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="admin-container">
                    <div className="admin-header">
                        <h1 className="admin-title">Admin Panel</h1>
                    </div>

                    <div className="add-form">
                        <div className="add-icon">+</div>
                        <input
                            type="text"
                            className="add-input"
                            placeholder="Resource Name"
                            value={newResource.name}
                            onChange={(e) => setNewResource({...newResource, name: e.target.value})}
                        />
                        <select
                            className="add-select"
                            value={newResource.category}
                            onChange={(e) => setNewResource({...newResource, category: e.target.value})}
                        >
                            <option value="tools">Tools</option>
                            <option value="inspiration">Inspiration</option>
                            <option value="assets">Assets</option>
                            <option value="colors">Colors</option>
                        </select>
                        <input
                            type="url"
                            className="add-input"
                            placeholder="URL"
                            value={newResource.url}
                            onChange={(e) => setNewResource({...newResource, url: e.target.value})}
                        />
                        <input
                            type="file"
                            className="add-file-input"
                            accept="image/*"
                            onChange={handleFileUpload}
                        />
                        <button onClick={handleAddResource} className="add-btn">Add</button>
                    </div>

                    <table className="resources-table">
                        <thead>
                            <tr>
                                <th>Preview</th>
                                <th>Name</th>
                                <th>Category</th>
                                <th>URL</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {resources.map((resource) => (
                                <tr key={resource.id}>
                                    <td>
                                        <div className={`table-preview ${resource.category}`}>
                                            {resource.thumbnail ? (
                                                <img src={resource.thumbnail} alt={resource.name} />
                                            ) : (
                                                resource.preview
                                            )}
                                        </div>
                                    </td>
                                    <td>
                                        {editingId === resource.id ? (
                                            <input
                                                type="text"
                                                className="edit-input"
                                                value={editForm.name}
                                                onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                                            />
                                        ) : (
                                            <strong>{resource.name}</strong>
                                        )}
                                    </td>
                                    <td>
                                        {editingId === resource.id ? (
                                            <select
                                                className="edit-input"
                                                value={editForm.category}
                                                onChange={(e) => setEditForm({...editForm, category: e.target.value})}
                                            >
                                                <option value="tools">Tools</option>
                                                <option value="inspiration">Inspiration</option>
                                                <option value="assets">Assets</option>
                                                <option value="colors">Colors</option>
                                            </select>
                                        ) : (
                                            <span className={`table-category ${resource.category}`}>
                                                {resource.category}
                                            </span>
                                        )}
                                    </td>
                                    <td>
                                        {editingId === resource.id ? (
                                            <input
                                                type="url"
                                                className="edit-input"
                                                value={editForm.url}
                                                onChange={(e) => setEditForm({...editForm, url: e.target.value})}
                                            />
                                        ) : (
                                            resource.url
                                        )}
                                    </td>
                                    <td>
                                        <div className="table-actions">
                                            {editingId === resource.id ? (
                                                <button onClick={handleUpdateResource} className="done-btn">
                                                    Done
                                                </button>
                                            ) : (
                                                <button onClick={() => handleEditResource(resource)} className="edit-btn">
                                                    Edit
                                                </button>
                                            )}
                                            <button onClick={() => handleDeleteResource(resource.id)} className="delete-btn">
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {resources.length === 0 && (
                        <div className="empty-state">
                            <div className="empty-icon">📂</div>
                            <p>No resources yet. Add your first resource above!</p>
                        </div>
                    )}
                </div>
            </>
        );
    }

    // Home View (Public)
    return (
        <>
            <div className="header">
                <div className="container">
                    <div className="header-content">
                        <div className="logo-section">
                            <div className="logo">
                                <img src="assets/logos/cueponi-h.svg" alt="Cueponi" />
                            </div>
                        </div>
                        <div className="header-actions">
                            <div className="search-box">
                                <input
                                    type="text"
                                    className="search-input"
                                    placeholder="Search"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                <span className="search-icon">🔍</span>
                            </div>
                            {isAuthenticated ? (
                                <>
                                    <span className="user-info">Welcome, Jando</span>
                                    <button onClick={() => navigateTo('admin')} className="add-resource-btn">
                                        Add resources
                                    </button>
                                    <button onClick={handleLogout} className="logout-btn">
                                        Log Out
                                    </button>
                                </>
                            ) : (
                                <button onClick={() => navigateTo('login')} className="login-btn">
                                    Login
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="main-layout">
                    <aside className="sidebar">
                        <h3 className="sidebar-title">Categories</h3>
                        <ul className="category-list">
                            {['all', 'inspiration', 'colors', 'tools', 'assets'].map((category) => (
                                <li key={category} className="category-item">
                                    <button
                                        className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                                        data-category={category}
                                        onClick={() => setSelectedCategory(category)}
                                    >
                                        {category === 'all' ? 'All' : category.charAt(0).toUpperCase() + category.slice(1)}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </aside>

                    <main>
                        <div className="resources-grid">
                            {filteredResources.map((resource) => (
                                <div
                                    key={resource.id}
                                    className={`resource-card ${resource.category}`}
                                    onClick={() => window.open(resource.url, '_blank')}
                                >
                                    <div className="resource-preview">
                                        {resource.thumbnail ? (
                                            <img src={resource.thumbnail} alt={resource.name} />
                                        ) : (
                                            resource.preview
                                        )}
                                    </div>
                                    <div className="resource-info">
                                        <h3 className="resource-name">{resource.name}</h3>
                                        <span className="resource-category">
                                            {resource.category}
                                        </span>
                                        <div className="resource-link-icon">
                                            →
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {filteredResources.length === 0 && (
                            <div className="empty-state">
                                <div className="empty-icon">🔍</div>
                                <h3>No resources found</h3>
                                <p>Try adjusting your search or filters</p>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </>
    );
}

// Render the app
ReactDOM.render(<CueponiApp />, document.getElementById('root'));