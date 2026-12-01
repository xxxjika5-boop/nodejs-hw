import { Router } from 'express';
import { celebrate } from 'celebrate';
import {
  requestResetEmailSchema,
  resetPasswordSchema,
} from '../validations/authValidation.js';

import {
  registerUser,
  loginUser,
  refreshUserSession,
  logoutUser,
  requestResetEmail,
  resetPassword,
} from '../controllers/authController.js';

import {
  registerUserSchema,
  loginUserSchema,
} from '../validations/authValidation.js';



const router = Router();

router.use((req, res, next) => {
  console.log(
    'AUTH ROUTER:',
    req.method,
    req.originalUrl,
  );

  next();
});

router.post(
  '/auth/register',
  celebrate(registerUserSchema),
  registerUser,
);

router.post(
  '/auth/login',
  celebrate(loginUserSchema),
  loginUser,
);

router.post(
  '/auth/refresh',
  refreshUserSession,
);

router.post(
  '/auth/logout',
  logoutUser,
);

router.post(
  '/auth/request-reset-email',
  celebrate(requestResetEmailSchema),
  requestResetEmail,
);

router.post(
  '/auth/reset-password',
  celebrate(resetPasswordSchema),
  resetPassword,
);
export default router;
