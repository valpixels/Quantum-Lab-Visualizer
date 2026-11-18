import { Router, type IRouter } from "express";
import assessmentsRouter from "./assessments";
import pollsRouter from "./polls";

const router: IRouter = Router();

router.use(assessmentsRouter);
router.use(pollsRouter);

export default router;
