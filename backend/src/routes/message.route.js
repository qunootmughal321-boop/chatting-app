import express from 'express';

const router = express.Router();

router.get("/sen",(req,res)=>{
    res.send("send message endpoint");
});

export default router;