import express from 'express';
import { index } from '../controllers/home.c.js';

const router = express.Router();

router.get('/', index);

export default router;