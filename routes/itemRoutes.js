import express from "express";

import { AppDataSource} from "../data-source.js"; 
import {Item} from "../entity/Item.js"; 
const router= express.Router();
const itemRepo=AppDataSource.getRepository("Item");  


router.post("/", async (req, res) => { 

try {



const item= itemRepo.create({ name: req.body.name});



const saved =await itemRepo.save(item);

res.json(saved);

 




} catch (err) {
    res.status(500).json({ error: err.message });
}
});
router.get("/", async (req, res) => {

try {

const items =await itemRepo.find();

res.json(items);

} catch (err) {

 res.status(500).json({ error: err.message });
}
 });
 export default router;
