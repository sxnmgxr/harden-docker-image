const { Router } = require("express");
const { createTeam, getByName, getAllTeams, updateTeamByName, deleteTeamByName } = require("../controller/team");
const isAuthenticated = require("../middleware/isAuthenticated");
const { isAuthorized } = require("../middleware/isAuthorized");

const teamRouter = Router();

teamRouter.post("/",isAuthenticated,isAuthorized("admin"), createTeam);
teamRouter.get("/search/:name", getByName);
teamRouter.get("/", getAllTeams);
teamRouter.put("/:name", isAuthenticated,isAuthorized("admin"), updateTeamByName);
teamRouter.delete("/:name", isAuthenticated,isAuthorized("admin"), deleteTeamByName);
module.exports = teamRouter;