const { useState, useEffect } = React;

// Your 4 resources - this is the data that will show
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
    }
];

// Admin login credentials
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin';

function CueponiApp() {
    // Use only your 4 resources, ignore localStorage
    const [resources, setResources] = useState(initialResources);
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
    const [selectedFileName, setSelectedFileName] = useState('');

    // Save to localStorage when resources change (optional)
    useEffect(() => {
        localStorage.setItem('cueponi-resources', JSON.stringify(resources));
    }, [resources]);

    // Login function
    const handleLogin = (e) => {
        e.preventDefault();
        if (loginForm.username === ADMIN_USERNAME && loginForm.password === ADMIN_PASSWORD) {
            setIsAuthenticated(true);
            setCurrentView('admin');
        } else {
            alert('Invalid credentials');
        }
    };

    // Logout function
    const handleLogout = () => {
        setIsAuthenticated(false);
        setCurrentView('home');
        setLoginForm({ username: '', password: '' });
    };

    // Add new resource
    const handleAddResource = () => {
        if (newResource.name && newResource.url) {
            const resource = {
                ...newResource,
                id: Date.now(),
                thumbnail: newResource.thumbnail || generateDefaultThumbnail(newResource.category)
            };
            setResources([...resources, resource]);
            setNewResource({ name: '', category: 'tools', url: '', thumbnail: '', preview: '🔗' });
            setSelectedFileName('');
        }
    };

    // Delete resource
    const handleDeleteResource = (id) => {
        if (confirm('Are you sure you want to delete this resource?')) {
            setResources(resources.filter(r => r.id !== id));
        }
    };

    // Start editing resource
    const handleEditResource = (resource) => {
        setEditingId(resource.id);
        setEditForm(resource);
    };

    // Save edited resource
    const handleUpdateResource = () => {
        setResources(resources.map(r => 
            r.id === editingId ? editForm : r
        ));
        setEditingId(null);
        setEditForm({});
    };

    // Handle file upload
    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFileName(file.name);
            const reader = new FileReader();
            reader.onload = (event) => {
                setNewResource({
                    ...newResource,
                    thumbnail: event.target.result
                });
            };
            reader.readAsDataURL(file);
        }
    };

    // Generate default thumbnail
    const generateDefaultThumbnail = (category) => {
        const colors = {
            tools: '%23FF6B6B',
            inspiration: '%234ECDC4',
            assets: '%23FFE66D',
            colors: '%23FF8B94'
        };
        return `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="${colors[category] || '%23333'}" stroke="white" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/></svg>`;
    };

    // Filter resources
    const filteredResources = resources.filter(resource => {
        const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
        const matchesSearch = resource.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // LOGIN VIEW
    if (currentView === 'login') {
        return (
            <div className="login-container">
                <div className="login-box">
                    <img src="assets/logos/cueponi-v.svg" alt="Cueponi" className="login-logo" />
                    <h1 className="login-title">Welcome Back</h1>
                    <p className="login-subtitle">Admin Panel</p>
                    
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

    // ADMIN DASHBOARD VIEW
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
                        <div className="file-input-wrapper">
                            <input
                                type="file"
                                className="add-file-input"
                                accept="image/*"
                                onChange={handleFileUpload}
                                id="thumbnail-upload"
                            />
                            <label 
                                htmlFor="thumbnail-upload" 
                                className={`file-input-label ${selectedFileName ? 'file-selected' : ''}`}
                            >
                                {selectedFileName ? '✓ Selected' : 'Upload'}
                            </label>
                        </div>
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

    // HOME VIEW (Main page)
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
                                    <button onClick={() => setCurrentView('admin')} className="add-resource-btn">
                                        Add resources
                                    </button>
                                    <button onClick={handleLogout} className="logout-btn">
                                        Log Out
                                    </button>
                                </>
                            ) : (
                                <button onClick={() => setCurrentView('login')} className="login-btn">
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