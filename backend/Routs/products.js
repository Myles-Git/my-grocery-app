import express from "express";
import { fishProducts, fruitProducts, getAllProducts, meatProducts, pastaProducts, vegetablesProducts } from "../controllers/products.js";

const router = express.Router();

router.get("/", getAllProducts);
router.get("/meat", meatProducts);
router.get("/fish", fishProducts);
router.get("/vegetables", vegetablesProducts);
router.get("/fruit", fruitProducts);
router.get("/pasta", pastaProducts);

export default router;