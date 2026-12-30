const express = require('express');
const router = express.Router();
const Issue = require('../models/Issue');

router.get("/",async(req,res)=>{
    try{
        const issues=await Issue.find()
        res.status(200).json({
        message: "Issues fetched successfully",
        issues
        });
    }
    catch(err){
         console.error(err);
        res.status(500).json({message:"Server Error"})
       
    }
})

router.get("/:id",async(req,res)=>{
    try{
      const findById=await Issue.findById(req.params.id)
      if(findById){
         res.status(200).json({message:"Issue found", issue: findById})
      }
      else{
        res.status(404).json({message:"Issue not found"})
      }
    }
    catch(err){
         console.error(err);
        res.status(400).json({message:"Bad Request"})
    }
})

router.post("/",async(req,res)=>{
    const {title,description,category,priority,imageUrl}=req.body;
    try{
   const newIssue=new Issue({title,description,category,priority,imageUrl});
   await newIssue.save();
   return res.status(201).json({message:"Issue created successfully",issue:newIssue});
    }
    catch(err){
         console.error(err);
        res.status(500).json({message:"Server Error"})
       
    }
})



router.put("/:id", async (req, res) => {
    const { title, description, category, priority, imageUrl } = req.body;

    const updateData = {
        title,
        description,
        category,
        priority,
        imageUrl
    };

    try {
        const updateById = await Issue.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );

        if (updateById) {
            res.status(200).json({
                message: "Issue updated successfully",
                issue: updateById
            });
        } else {
            res.status(404).json({
                message: "Issue not found"
            });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Server Error"
        });
    }
});

router.delete("/:id",async(req,res)=>{
    const {id}=req.params;
    try{
        const deleteById=await Issue.findByIdAndDelete(id); 
        if(deleteById){
            res.status(200).json({message:"Issue deleted successfully"})
        }
        else{
            res.status(404).json({message:"Issue not found"})
        }
    }
    catch(err){
        console.error(err);
        res.status(500).json({message:"Server Error"})
    }
})

module.exports=router;