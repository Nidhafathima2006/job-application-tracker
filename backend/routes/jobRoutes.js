console.log("JOB ROUTES LOADED");
const express = require("express");
const router = express.Router();

const {
    createJob,
    getJobs,
    updateJob,
    deleteJob
} = require("../controllers/jobController");
router.get("/test", (req, res) => {
    res.send("Job route is working");
});

router.post("/", createJob);

router.get("/", getJobs);
router.put("/:id", updateJob);
router.delete("/:id", deleteJob);

module.exports = router;