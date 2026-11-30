const User = require("../models/User");
const Circle = require("../models/Circle");

module.exports = {
    getTeam: async (req, res) => {
        try {
            const circle = await Circle.findOne({ circleMembers: req.user.id }).populate("circleMembers");
            if (!circle) {
                console.log("Circle not found!");
                return res.redirect("/dashboard")
            }
            res.render('team', { layout: false, page: "team", user: req.user, circle })
        }
        catch (err) {
            console.log(err);
        }
    },

    addMember: async (req, res) => {
        try {
            const circle = await Circle.findOne({ circleMembers: req.user.id });
            const member = await User.findOne({ email: req.body.email });
            if (!member) {
                console.log("Member not found!");
                return res.redirect("/team")
            }
            await Circle.deleteOne({ careCoordinator: member.id });
            circle.circleMembers.push(member.id);
            await circle.save();
            res.redirect('/team');
        }
        catch (err) {
            console.log(err);
        }
    }
};