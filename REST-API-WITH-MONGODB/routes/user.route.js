const express = require("express");
const router = express.Router();

const {getAllUsers, createUser, getOneUser, deleteUser, updateUser} = require("../controllers/user.controller");


router.get("/", getAllUsers);
router.get("/:id", getOneUser);
router.delete("/:id", deleteUser);
router.patch("/:id", updateUser);
router.post("/", createUser);

// 4oiRpNYpsAQXQ78T mdtarekrohmankhan_db_user
module.exports = router;