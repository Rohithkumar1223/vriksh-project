import React, { useEffect, useState } from "react";
import { Pencil, Trash2, PlusCircle, FileText, CalendarDays, User, Link as LinkIcon } from "lucide-react";

const getImageUrl = (imagePath) => {
    if (!imagePath) return "";
    if (imagePath.startsWith("/uploads")) {
        return `http://localhost:5000${imagePath}`;
    }
    return imagePath;
};

const BlogsAdmin = () => {
    const [blogs, setBlogs] = useState([]);
    const [form, setForm] = useState({
        title: "",
        author: "",
        date: "",
        slug: "",
        content: ""
    });
    const [selectedImage, setSelectedImage] = useState(null);
    const [previewImage, setPreviewImage] = useState("");
    const [editId, setEditId] = useState(null);

    const fetchBlogs = async () => {
        try {
            const res = await fetch("http://localhost:5000/blogs");
            const data = await res.json();
            setBlogs(data);
        } catch (error) {
            console.error("Error fetching blogs:", error);
        }
    };

    useEffect(() => {
        fetchBlogs();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const method = editId ? "PUT" : "POST";
            const url = editId
                ? `http://localhost:5000/blogs/${editId}`
                : "http://localhost:5000/blogs";

            const formData = new FormData();
            formData.append("title", form.title);
            formData.append("author", form.author);
            formData.append("date", form.date);
            formData.append("slug", form.slug);
            formData.append("content", form.content);

            if (selectedImage) {
                formData.append("image", selectedImage);
            }

            await fetch(url, {
                method,
                body: formData
            });

            setForm({
                title: "",
                author: "",
                date: "",
                slug: "",
                content: ""
            });
            setSelectedImage(null);
            setPreviewImage("");
            setEditId(null);
            fetchBlogs();
        } catch (error) {
            console.error("Error saving blog:", error);
        }
    };

    const deleteBlog = async (id) => {
        try {
            await fetch(`http://localhost:5000/blogs/${id}`, {
                method: "DELETE"
            });
            fetchBlogs();
        } catch (error) {
            console.error("Error deleting blog:", error);
        }
    };

    const editBlog = (blog) => {
        setForm({
            title: blog.title || "",
            author: blog.author || "",
            date: blog.date || "",
            slug: blog.slug || "",
            content: blog.content || ""
        });
        setEditId(blog._id);
        setSelectedImage(null);
        setPreviewImage(getImageUrl(blog.image || ""));
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedImage(file);
            setPreviewImage(URL.createObjectURL(file));
        }
    };

    const handleCancelEdit = () => {
        setForm({
            title: "",
            author: "",
            date: "",
            slug: "",
            content: ""
        });
        setSelectedImage(null);
        setPreviewImage("");
        setEditId(null);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#f7f4fb] via-white to-[#f3ecfb] p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div>
                        <p className="text-sm font-medium text-[#7c3aed] mb-2">Admin Panel / Blog Management</p>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            {editId ? "Edit Blog" : "Manage Blogs"}
                        </h2>
                        <p className="text-gray-500 mt-2 text-sm md:text-base">
                            Add, update, and organize blog content from the admin dashboard.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 w-full lg:w-auto">
                        <div className="bg-white border border-purple-100 shadow-sm rounded-2xl px-5 py-4 min-w-[160px]">
                            <p className="text-sm text-gray-500">Total Blogs</p>
                            <h3 className="text-2xl font-bold text-[#6d28d9]">{blogs.length}</h3>
                        </div>
                        <div className="bg-white border border-purple-100 shadow-sm rounded-2xl px-5 py-4 min-w-[160px]">
                            <p className="text-sm text-gray-500">Status</p>
                            <h3 className="text-lg font-semibold text-green-600">Active</h3>
                        </div>
                    </div>
                </div>

                <div className="bg-white/90 backdrop-blur-sm border border-purple-100 shadow-xl rounded-3xl p-5 md:p-8 mb-10">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-fuchsia-500 flex items-center justify-center text-white shadow-md">
                            <FileText size={22} />
                        </div>
                        <div>
                            <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                                {editId ? "Update Blog Details" : "Create New Blog"}
                            </h3>
                            <p className="text-sm text-gray-500">
                                Fill in the blog information below.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="text-sm font-semibold text-gray-700 mb-2 block">Title</label>
                                <input
                                    placeholder="Enter blog title"
                                    value={form.title}
                                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none px-4 py-3.5 text-gray-800 transition"
                                    required
                                />
                            </div>

                            <div>
                                <label className="text-sm font-semibold text-gray-700 mb-2 block">Author</label>
                                <input
                                    placeholder="Enter author name"
                                    value={form.author}
                                    onChange={(e) => setForm({ ...form, author: e.target.value })}
                                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none px-4 py-3.5 text-gray-800 transition"
                                    required
                                />
                            </div>

                            <div>
                                <label className="text-sm font-semibold text-gray-700 mb-2 block">Date</label>
                                <input
                                    placeholder="DD-MM-YYYY"
                                    value={form.date}
                                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none px-4 py-3.5 text-gray-800 transition"
                                    required
                                />
                            </div>

                            <div>
                                <label className="text-sm font-semibold text-gray-700 mb-2 block">Upload Image</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none px-4 py-3 text-gray-800 transition file:mr-4 file:py-2 file:px-4 file:border-0 file:rounded-full file:bg-purple-100 file:text-purple-700 file:font-semibold hover:file:bg-purple-200"
                                    required={!editId}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-gray-700 mb-2 block">Slug</label>
                            <input
                                placeholder="Enter blog slug"
                                value={form.slug}
                                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                                className="w-full rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none px-4 py-3.5 text-gray-800 transition"
                                required
                            />
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-gray-700 mb-2 block">Content</label>
                            <textarea
                                placeholder="Write the full blog content here..."
                                rows={6}
                                value={form.content}
                                onChange={(e) => setForm({ ...form, content: e.target.value })}
                                className="w-full rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none px-4 py-4 text-gray-800 transition resize-none"
                                required
                            />
                        </div>

                        {previewImage && (
                            <div className="rounded-2xl border border-dashed border-purple-200 bg-purple-50/50 p-4">
                                <p className="text-sm font-medium text-gray-700 mb-3">Image Preview</p>
                                <img
                                    src={previewImage}
                                    alt="Preview"
                                    className="w-full max-w-md h-56 object-cover rounded-2xl shadow-sm border border-white"
                                />
                            </div>
                        )}

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                type="submit"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple-700 to-fuchsia-600 px-6 py-3.5 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all"
                            >
                                <PlusCircle size={18} />
                                {editId ? "Update Blog" : "Add Blog"}
                            </button>

                            {editId && (
                                <button
                                    type="button"
                                    onClick={handleCancelEdit}
                                    className="rounded-2xl border border-gray-200 bg-white px-6 py-3.5 text-gray-700 font-semibold hover:bg-gray-50 transition"
                                >
                                    Cancel Edit
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                <div>
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900">Published Blogs</h3>
                            <p className="text-sm text-gray-500 mt-1">
                                Manage all blogs added from the admin panel.
                            </p>
                        </div>
                    </div>

                    {blogs.length === 0 ? (
                        <div className="bg-white border border-purple-100 rounded-3xl p-10 text-center shadow-sm">
                            <div className="w-16 h-16 mx-auto rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center mb-4">
                                <FileText size={28} />
                            </div>
                            <h4 className="text-xl font-bold text-gray-900">No blogs found</h4>
                            <p className="text-gray-500 mt-2">
                                Start by adding your first blog from the form above.
                            </p>
                        </div>
                    ) : (
                        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                            {blogs.map((blog) => (
                                <div
                                    key={blog._id}
                                    className="group bg-white border border-purple-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                >
                                    <div className="relative">
                                        <img
                                            src={getImageUrl(blog.image)}
                                            alt={blog.title}
                                            className="h-52 w-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-80" />
                                        <div className="absolute bottom-4 left-4 right-4">
                                            <span className="inline-block text-xs font-semibold bg-white/90 text-purple-700 px-3 py-1 rounded-full">
                                                Blog Post
                                            </span>
                                        </div>
                                    </div>

                                    <div className="p-5">
                                        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">
                                            {blog.title}
                                        </h3>

                                        <div className="space-y-2 mb-4">
                                            <p className="text-sm text-gray-500 flex items-center gap-2">
                                                <User size={15} className="text-purple-500" />
                                                {blog.author || "Unknown Author"}
                                            </p>
                                            <p className="text-sm text-gray-500 flex items-center gap-2">
                                                <CalendarDays size={15} className="text-purple-500" />
                                                {blog.date || "No date"}
                                            </p>
                                            {blog.slug && (
                                                <p className="text-sm text-gray-500 flex items-center gap-2 truncate">
                                                    <LinkIcon size={15} className="text-purple-500" />
                                                    {blog.slug}
                                                </p>
                                            )}
                                        </div>

                                        <p className="text-sm text-gray-600 line-clamp-3 min-h-[60px]">
                                            {blog.content || "No content available for this blog."}
                                        </p>

                                        <div className="flex gap-3 mt-5">
                                            <button
                                                onClick={() => editBlog(blog)}
                                                className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-50 text-blue-700 font-semibold py-3 hover:bg-blue-100 transition"
                                            >
                                                <Pencil size={16} />
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => deleteBlog(blog._id)}
                                                className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-red-50 text-red-600 font-semibold py-3 hover:bg-red-100 transition"
                                            >
                                                <Trash2 size={16} />
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BlogsAdmin;