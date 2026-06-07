document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('create-post-form');
    const postsContainer = document.getElementById('posts-container');

    // Fetch and display posts when page loads
    fetchPosts();

    // Handle form submission to create a new post
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const title = document.getElementById('title').value;
        const author = document.getElementById('author').value;
        const content = document.getElementById('content').value;

        try {
            const response = await fetch('/api/posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ title, author, content })
            });

            if (response.ok) {
                // Clear form
                form.reset();
                // Refresh posts
                fetchPosts();
            } else {
                alert('Failed to create post. Check console.');
            }
        } catch (error) {
            console.error('Error creating post:', error);
            alert('Error creating post.');
        }
    });

    // Function to fetch all posts from the REST API
    async function fetchPosts() {
        try {
            const response = await fetch('/api/posts');
            const result = await response.json();
            
            if (response.ok) {
                renderPosts(result.data);
            } else {
                postsContainer.innerHTML = `<div class="loading">Failed to load posts.</div>`;
            }
        } catch (error) {
            console.error('Error fetching posts:', error);
            postsContainer.innerHTML = `<div class="loading">Error connecting to API.</div>`;
        }
    }

    // Function to render posts in the DOM
    function renderPosts(posts) {
        if (!posts || posts.length === 0) {
            postsContainer.innerHTML = `<div class="loading">No posts yet. Be the first to create one!</div>`;
            return;
        }

        postsContainer.innerHTML = ''; // Clear container

        posts.forEach(post => {
            const date = new Date(post.created_at).toLocaleDateString(undefined, { 
                year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit'
            });

            const card = document.createElement('div');
            card.className = 'post-card';
            card.innerHTML = `
                <div class="post-header">
                    <div>
                        <div class="post-title">${escapeHTML(post.title)}</div>
                        <div class="post-meta">By ${escapeHTML(post.author)} • ${date}</div>
                    </div>
                    <button class="btn-small" onclick="deletePost(${post.id})">Delete</button>
                </div>
                <div class="post-content">${escapeHTML(post.content)}</div>
            `;
            postsContainer.appendChild(card);
        });
    }

    // Function to delete a post using the REST API
    window.deletePost = async function(id) {
        if (!confirm('Are you sure you want to delete this post?')) return;

        try {
            const response = await fetch(`/api/posts/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                fetchPosts(); // Refresh list after deleting
            } else {
                alert('Failed to delete post.');
            }
        } catch (error) {
            console.error('Error deleting post:', error);
        }
    }

    // Basic HTML escaping to prevent XSS
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }
});
