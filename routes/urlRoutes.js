import { Router } from 'express';
import { shortenURL, redirectURL, showURLClicks } from '../controllers/urlController.js';

const urlRouter = Router();

urlRouter.post('/create-url', shortenURL);
urlRouter.get('/:code', redirectURL);
urlRouter.get('/stats/:code', showURLClicks);

export default urlRouter;
