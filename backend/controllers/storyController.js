const story = require("../data/storyData");

exports.getStep = (req, res) => {
  try {
    const step = req.params.step;

    console.log("STEP HIT:", step);

    // ✅ if step not found default start
    if (!story[step]) {
      return res.json(story["start"]);
    }

    // ✅ normal response
    return res.json(story[step]);

  } catch (err) {
    console.error("Story Error:", err);
    return res.status(500).json({
      error: "Server error while fetching story"
    });
  }
};