import express from "express";
import { addNewOrder, getPreviousOrdersData} from "../controllers/orders.js";

const router = express.Router();

router.post("/add-new-order", addNewOrder)
router.get("/previous-orders-data", getPreviousOrdersData)

export default router;
