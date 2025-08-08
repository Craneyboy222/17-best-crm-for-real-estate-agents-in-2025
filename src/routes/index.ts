import { Router } from 'express';
import apiRoutes from './api';

const router = Router();

router.use('/leads', apiRoutes.leads);
router.use('/contacts', apiRoutes.contacts);
router.use('/opportunities', apiRoutes.opportunities);

export default router;