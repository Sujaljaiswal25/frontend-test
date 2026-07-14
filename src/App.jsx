import { useEffect, useState } from "react";
import { getPosts } from "./api/postApis";

const App = () => {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({ title: "", body: "" });
  const [editingPostId, setEditingPostId] = useState(null);
  const [editedPost, setEditedPost] = useState({ title: "", body: "" });

  const startEditing = (post) => {
    setEditingPostId(post.id);
    setEditedPost({ title: post.title, body: post.body });
  };

  const createPost = () => {
    if (newPost.title.trim() && newPost.body.trim()) {
      const newPostWithId = {
        ...newPost,
        id: posts.length ? Math.max(...posts.map((post) => post.id)) + 1 : 1,
      };
      setPosts((currentPosts) => [...currentPosts, newPostWithId]);
      setNewPost({ title: "", body: "" });
    }
  };

  const updateEditedPost = (field, value) => {
    setEditedPost((currentPost) => ({
      ...currentPost,
      [field]: value,
    }));
  };

  const savePost = () => {
    setPosts((currentPosts) =>
      currentPosts.map((post) =>
        post.id === editingPostId
          ? {
              ...post,
              title: editedPost.title.trim(),
              body: editedPost.body.trim(),
            }
          : post,
      ),
    );
    setEditingPostId(null);
    setEditedPost({ title: "", body: "" });
  };

  const cancelEditing = () => {
    setEditingPostId(null);
    setEditedPost({ title: "", body: "" });
  };

  const deletePost = (postId) => {
    setPosts((currentPosts) =>
      currentPosts.filter((post) => post.id !== postId),
    );

    if (editingPostId === postId) {
      cancelEditing();
    }
  };

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const loadedPosts = await getPosts();
        setPosts(loadedPosts);
      } catch (error) {
        console.error("Error fetching posts:", error);
      }
    };
    fetchPosts();
  }, []);



  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-3xl font-bold text-slate-900">Posts</h1>
        <div className="mb-6 space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <input
            value={newPost.title}
            onChange={(event) =>
              setNewPost((currentPost) => ({
                ...currentPost,
                title: event.target.value,
              }))
            }
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
            placeholder="Post title"
          />
            <textarea
            value={newPost.body}
            onChange={(event) =>
              setNewPost((currentPost) => ({
                ...currentPost,
                body: event.target.value,
              }))
            }
            className="min-h-28 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
            placeholder="Post body"
            />
            <button
            onClick={createPost}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Create Post
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {posts.map((post) => {
            const isEditing = editingPostId === post.id;

            return (
              <div
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                key={post.id}
              >
                {isEditing ? (
                  <div className="space-y-3">
                    <input
                      value={editedPost.title}
                      onChange={(event) =>
                        updateEditedPost("title", event.target.value)
                      }
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                      placeholder="Post title"
                    />
                    <textarea
                      value={editedPost.body}
                      onChange={(event) =>
                        updateEditedPost("body", event.target.value)
                      }
                      className="min-h-28 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                      placeholder="Post body"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={savePost}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEditing}
                        className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h2 className="text-xl font-semibold text-slate-900">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-slate-600">{post.body}</p>
                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => startEditing(post)}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deletePost(post.id)}
                        className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
      
    
  );
};

export default App;
