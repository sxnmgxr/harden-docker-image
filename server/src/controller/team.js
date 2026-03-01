

const {
  createTeamMemberService,
  getTeamMemberByName,
  getAllTeamMemberService,
  updateTeamMemberService,
  deleteTeamMemberService,
} = require("../services/team");

exports.createTeam = async (req, res) => {
  try {
    const data = req.body;
    const team = await createTeamMemberService(data);
    res.status(200).json({
      success: true,
      message: "Team created successfully",
      team,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getByName = async (req, res) => {
  try {
    const name = req.params.name;
    const team = await getTeamMemberByName(name);
    res.status(200).json({
      success: true,
      message: "Team fetching successfully",
      team,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAllTeams = async (req, res) => {
  try {
    const teams = await getAllTeamMemberService({});
    res.status(200).json({
      success: true,
      message: "Fetching all teams successfully",
      teams,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateTeamByName = async (req, res) => {
  const { name: memberName } = req.params;
  const data = req.body;
  try {
    const updatedTeamMember = await updateTeamMemberService(memberName, data);
    if (!updatedTeamMember) {
      return res.status(404).json({
        success: false,
        message: "Team member not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Team member updated successfully",
      data: updatedTeamMember,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteTeamByName = async (req, res) => {
  const { name: memberName } = req.params;
    try {
    const deleted = await deleteTeamMemberService(memberName);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Team member not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Team member deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
        message: error.message,
    });
  }
};
