const express= require("express")
const { getRecipes, getRecipe, addRecipe, deleteRecipe, editRecipe,upload } = require("../controllers/recipe")
const verifyToken = require("../middleware/auth")
const router= express.Router()

router.get("/", getRecipes ) //Get all recipes
router.get("/:id", getRecipe ) //Get recipe
router.post("/", verifyToken, upload.single('file'), addRecipe ) //Create recipe
router.put("/:id",upload.single('file'), editRecipe ) //Edit recipe
router.delete("/:id", deleteRecipe ) //Delete recipe

module.exports= router