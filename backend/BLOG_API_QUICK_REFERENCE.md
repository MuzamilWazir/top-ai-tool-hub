# Blog API - Quick Reference Guide

## 📝 Example: Create a Blog with JavaScript/Node.js

```javascript
const FormData = require('form-data');
const fs = require('fs');
const axios = require('axios');

async function createBlog() {
  const formData = new FormData();

  // Add text fields
  formData.append('title', 'Getting Started with AI');
  formData.append('excerpt', 'A comprehensive guide to AI basics');
  formData.append('category', 'AI-Fundamentals');
  formData.append('authorName', 'John Doe');
  formData.append('authorTitle', 'AI Expert');
  formData.append('readTime', '8');
  formData.append('tags', 'AI,Machine Learning,Beginner');
  formData.append('thumbnailAlt', 'AI Cover Image');

  // Add content blocks as JSON
  const content = [
    {
      type: 'heading',
      text: 'Introduction to AI',
      level: 1
    },
    {
      type: 'paragraph',
      text: 'Artificial Intelligence is reshaping the world...'
    },
    {
      type: 'image',
      url: '',
      alt: 'AI Concept Image',
      caption: 'Understanding AI'
    }
  ];
  formData.append('content', JSON.stringify(content));

  // Add files
  formData.append('thumbnail', fs.createReadStream('./thumbnail.png'));
  formData.append('authorImage', fs.createReadStream('./author.jpg'));
  formData.append('contentImages', fs.createReadStream('./image1.jpg'));

  try {
    const response = await axios.post(
      'http://localhost:5000/api/blogs/addblogs',
      formData,
      {
        headers: formData.getHeaders()
      }
    );
    console.log('Blog created:', response.data.data);
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}
```

---

## 📄 Example: Create a Blog with HTML Form

```html
<form method="POST" action="http://localhost:5000/api/blogs/addblogs" enctype="multipart/form-data">
  <!-- Text Fields -->
  <input type="text" name="title" placeholder="Blog Title" required>
  <textarea name="excerpt" placeholder="Blog Summary" required></textarea>
  <input type="text" name="category" placeholder="Category" required>
  <input type="text" name="authorName" placeholder="Author Name" required>
  <input type="text" name="authorTitle" placeholder="Author Title">
  <input type="number" name="readTime" placeholder="Read Time (minutes)">
  <input type="text" name="tags" placeholder="Tags (comma-separated)">
  <input type="text" name="thumbnailAlt" placeholder="Thumbnail Alt Text">

  <!-- File Uploads -->
  <input type="file" name="thumbnail" accept="image/*" required>
  <input type="file" name="authorImage" accept="image/*">
  <input type="file" name="contentImages" multiple accept="image/*">

  <!-- Content (Hidden) -->
  <textarea name="content" style="display:none;" id="contentField"></textarea>

  <button type="submit">Create Blog</button>
</form>

<script>
// Set content blocks as JSON
const contentBlocks = [
  { type: 'heading', text: 'Title', level: 1 },
  { type: 'paragraph', text: 'Content...' }
];
document.getElementById('contentField').value = JSON.stringify(contentBlocks);
</script>
```

---

## 🔍 Example: Fetch All Blogs

```javascript
async function getAllBlogs(page = 1, limit = 10, filters = {}) {
  const params = new URLSearchParams({
    page,
    limit,
    ...filters
  });

  const response = await fetch(`http://localhost:5000/api/blogs?${params}`);
  const data = await response.json();

  console.log(`Total blogs: ${data.total}`);
  console.log(`Current page: ${data.page}/${data.pages}`);
  console.log('Blogs:', data.data);

  return data;
}

// With filters
getAllBlogs(1, 10, {
  category: 'AI-Basics',
  tags: 'AI',
  search: 'machine learning'
});
```

---

## 🎯 Example: Get Blog by Slug

```javascript
async function getBlogBySlug(slug) {
  const response = await fetch(`http://localhost:5000/api/blogs/${slug}`);
  const data = await response.json();

  if (data.success) {
    console.log('Blog:', data.data);
    // Display blog content
    displayBlog(data.data);
  } else {
    console.error('Blog not found');
  }
}

// Usage
getBlogBySlug('ai-basics-guide');
```

---

## ✏️ Example: Update a Blog

```javascript
async function updateBlog(blogId, updates) {
  const response = await fetch(`http://localhost:5000/api/blogs/${blogId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      title: updates.title,
      excerpt: updates.excerpt,
      category: updates.category,
      readTime: updates.readTime,
      tags: updates.tags,
      isPublished: updates.isPublished
    })
  });

  const data = await response.json();
  if (data.success) {
    console.log('Blog updated:', data.data);
  }
}

// Usage
updateBlog('69902aab4ebd0f437bf620b6', {
  title: 'Updated Title',
  excerpt: 'Updated excerpt',
  readTime: 10
});
```

---

## 🗑️ Example: Delete a Blog

```javascript
async function deleteBlog(blogId) {
  const response = await fetch(`http://localhost:5000/api/blogs/${blogId}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json'
    }
  });

  const data = await response.json();
  if (data.success) {
    console.log('Blog deleted successfully');
  }
}

// Usage
deleteBlog('69902aab4ebd0f437bf620b6');
```

---

## 📦 Content Block Types Reference

### Heading Block
```json
{
  "type": "heading",
  "text": "Main Title",
  "level": 1
}
```

### Paragraph Block
```json
{
  "type": "paragraph",
  "text": "This is a paragraph of text..."
}
```

### Image Block
```json
{
  "type": "image",
  "url": "https://example.com/image.jpg",
  "alt": "Image description",
  "caption": "Optional image caption"
}
```

### Code Block
```json
{
  "type": "code",
  "text": "console.log('Hello, World!');",
  "language": "javascript"
}
```

### Callout Block
```json
{
  "type": "callout",
  "text": "Important information",
  "variant": "warning"
}
```
Variants: `info`, `warning`, `success`

---

## ⚠️ Error Handling

All errors are returned as JSON:

```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Field error 1", "Field error 2"]
}
```

Common error codes:
- **400**: Validation error or bad request
- **404**: Blog not found
- **500**: Server error

---

## 🔐 Important Notes

1. **Thumbnail is Required**: Always include a thumbnail image
2. **Content Format**: Must be valid JSON array of content blocks
3. **Slug Auto-generation**: Slugs are automatically generated from title
4. **Unique Slugs**: If slug exists, a counter is appended (e.g., "title-1", "title-2")
5. **File Upload**: Images are automatically uploaded to Cloudinary
6. **Published Status**: Blogs are published by default (isPublished: true)
7. **Read Time**: Default is 5 minutes if not provided
8. **Tags**: Can be sent as comma-separated string or array

---

## 🧪 Testing Endpoints with cURL

### Create Blog
```bash
curl -X POST http://localhost:5000/api/blogs/addblogs \
  -F "title=Test Blog" \
  -F "excerpt=Test excerpt" \
  -F "category=Test" \
  -F "authorName=Tester" \
  -F "thumbnail=@./image.png" \
  -F 'content=[{"type":"paragraph","text":"Content"}]'
```

### Get All Blogs
```bash
curl http://localhost:5000/api/blogs
```

### Get Blog by Slug
```bash
curl http://localhost:5000/api/blogs/test-blog
```

### Update Blog
```bash
curl -X PUT http://localhost:5000/api/blogs/BLOG_ID \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated","readTime":10}'
```

### Delete Blog
```bash
curl -X DELETE http://localhost:5000/api/blogs/BLOG_ID
```

---

## 📱 Frontend Integration Tips

1. **Use FormData**: For multipart uploads with files
2. **Show Upload Progress**: Monitor file upload progress
3. **Validate Content**: Check content blocks before sending
4. **Handle Slugs**: Use returned slug for routing/sharing
5. **Cache Blogs**: Cache GET responses for better performance
6. **Error Messages**: Display user-friendly error messages
