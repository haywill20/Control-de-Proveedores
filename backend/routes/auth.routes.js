import { Router } from 'express';
import { login } from '../controllers/auth.controller.js';
import { limiteLogin } from '../middlewares/security.middleware.js';
import { validarLogin } from '../middlewares/validation.middleware.js';

export const authRoutes = Router();

authRoutes.post('/login', limiteLogin, validarLogin, login);
