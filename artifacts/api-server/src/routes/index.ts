import { Router, type IRouter } from "express";
import healthRouter from "./health";
import classroomLearningRouter from "./classroom-learning";

const router: IRouter = Router();

router.use(healthRouter);
router.use(classroomLearningRouter);

export default router;
