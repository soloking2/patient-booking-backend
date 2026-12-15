import express from "express";
import {createServiceSchema, updateServiceSchema} from "./service.validation.js";
import {getAllService, createService, updateService, getServiceByI, deleteService} from "./servive.controller.js"
import { validate } from "../../middleware/validateMiddleware.js";
import { protect } from "../../middleware/authMiddleware.js";
import { authorize } from "../../middleware/roleMiddleware.js";

const router = express.Router();

router.use(protect);

router.route("/")
        .get(getAllService)
        .post(authorize("ADMIN"), validate(createServiceSchema), createService);

router.route("/:id")
    .get(getServiceByI)
    .put(authorize("ADMIN"), validate(updateServiceSchema), updateService)
    .delete(authorize("ADMIN"), deleteService)


export default router;