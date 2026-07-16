import { signup } from '#controllers/auth.controller.js';
import express from 'express';

const router = express.Router();

router.post('/sign-up', signup);
router.post('/sign-in', (req, res) => {
  // Handle login logic here
  res.send('Post request to /sign-in');
});
router.post('/sign-out', (req, res) => {
  // Handle sign-out logic here
  res.send('Post request to /sign-out');
});

export default router ;
