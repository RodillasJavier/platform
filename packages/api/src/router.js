import { Router } from 'express';
import * as Posts from './controllers/post_controller';
import signS3 from './services/s3';

const router = Router();

// Default index route
router.get('/', (req, res) => {
  return res.json({ message: 'welcome to our blog api!' });
});

router.route('/sign-s3').get(signS3);

// POST | Create a new post
router.post('/posts', async (req, res) => {
  const postInitInfo = req.body;

  try {
    const post = await Posts.createPost(postInitInfo);
    return res.json(post);
  } catch (error) {
    return res.status(422).json({ error: error.message });
  }
});

// GET | all posts
router.get('/posts', async (req, res) => {
  try {
    const posts = await Posts.getPosts();
    return res.json(posts);
  } catch (error) {
    return res.status(422).json({ error: error.message });
  }
});

// GET | a post by it's ID
router.get('/posts/:id', async (req, res) => {
  const postId = req.params.id;

  try {
    const post = await Posts.getPost(postId);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    return res.json(post);
  } catch (error) {
    return res.status(404).json({ error: error.message });
  }
});

// DELETE | a post by it's ID
router.delete('/posts/:id', async (req, res) => {
  const postId = req.params.id;

  try {
    const result = await Posts.deletePost(postId);
    return res.json(result);
  } catch (error) {
    return res.status(422).json({ error: error.message });
  }
});

// PUT | Update a post by it's ID and according to postFields
router.put('/posts/:id', async (req, res) => {
  const postId = req.params.id;
  const postFields = req.body;

  try {
    const post = await Posts.updatePost(postId, postFields);
    return res.json(post);
  } catch (error) {
    return res.status(422).json({ error: error.message });
  }
});

// PATCH | Update a post by it's ID and with optional fields
router.patch('/posts/:id', async (req, res) => {
  const postId = req.params.id;
  const postFields = req.body;

  try {
    const post = await Posts.updatePost(postId, postFields);
    return res.json(post);
  } catch (error) {
    return res.status(422).json({ error: error.message });
  }
});

export default router;
