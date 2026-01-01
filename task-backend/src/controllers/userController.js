const User = require("../models/user.model")
const Task = require("../models/task.model")
const { generateAccessToken, generateRefreshToken } = require("../utils/generateToken");
// const jwt = require("jsonwebtoken");

//Signup api
exports.signup = async (req, res) => {
    try {
        const { username, email, mobile, password } = req.body;

        //blank check
        const error = [];
        if (!username) {
            error.push("Username Required.")
        }
        if (!email) {
            error.push("email Required.")
        }
        if (!mobile) {
            error.push("mobile Required.")
        }
        if (!password) {
            error.push("password Required.")
        }

        if (error.length > 0) {
            return res.send(error);
        }

        //field validation
        if (username.length < 4) {
            error.push("username must be greater than 3 character.")
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            error.push("Invalid email format.")
        }

        const mobileRegex = /^[6-9][0-9]{9}$/;

        if (!mobileRegex.test(mobile)) {
            error.push("Mobile no must be 10 digits and start from 6 to 9.")
        }

        const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&]).{6,}$/;

        if (!passwordRegex.test(password)) {
            error.push("Password must be at least 6 characters and include uppercase, number, and special character");
        }

        if (error.length > 0) {
            return res.send(error);
        }

        //existing user
        const existingUser = await User.findOne({
            $or: [{ email }, { mobile }]
        });

        if (existingUser) {
            return res.send({ message: "Email or mobile already registered." })
        }


        //create user
        await User.create({
            username,
            email,
            mobile,
            password,

        })
        const user = await User.findOne({ email })

        res.status(201).json({ message: "User Registered Successfully.", data: user })

    } catch (error) {
        res.status(500).json({ message: 'Internal server error' })
    }

}

// ================================================================

//Login api
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // blank check
    const error = [];
    if (!email) {
      error.push("email Required.")
    }
    if (!password) {
      error.push("password Required.")
    }

    if (error.length > 0) {
      return res.status(400).send(error); // Bad Request
    }

    // field validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      error.push("Invalid email format.")
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&]).{6,}$/;
    if (!passwordRegex.test(password)) {
      error.push("Password must be at least 6 characters and include uppercase, number, and special character");
    }

    if (error.length > 0) {
      return res.status(400).send(error); // Bad Request
    }

    // DB Check
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ // Not Found
        message: "Email not Registered"
      })
    }
    

    // check password match or not
    if (user.password != password) {
      return res.status(401).json({ // Unauthorized
        message: "Email or Password is wrong."
      })
    }

    // Generate tokens
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    //Store token in cookie
    res.cookie("accessToken", accessToken, {
      httpOnly: true,       // cannot access from JS
      secure: false,        // true in production (HTTPS)
      sameSite: "lax",
      maxAge: 15 * 60 * 1000 // 15 minutes
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 1 * 24 * 60 * 60 * 1000 // 1 days
    });

    res.status(200).json({ // OK
      message: "Login Successfully.",
      user,
      accessToken,
      refreshToken
    });


  } catch (error) {
    res.status(500).json({ // Internal Server Error
      message: "Internal Server Error",
      error
    })
  }
}

// ================================================================

// get all user 
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: "admin" } })
      .select("-password") // hide password
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: users.length,
      users
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error
    });
  }
};


// get all task by user id
exports.getMyTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ assignedTo: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: tasks.length,
      tasks
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// change status by task id 
exports.updateMyTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatus = ["pending", "in-progress", "completed"];
    if (!allowedStatus.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const task = await Task.findOne({
      _id: req.params.id,
      assignedTo: req.user.id
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found or not assigned to you"
      });
    }

    task.status = status;
    await task.save();

    res.status(200).json({
      success: true,
      message: "Task status updated",
      task
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// get task on the basis of  priority
exports.getTasksByPriority = async (req, res) => {
  try {
    const { priority } = req.params;

    const allowed = ["low", "medium", "high"];
    if (!allowed.includes(priority)) {
      return res.status(400).json({ message: "Invalid priority" });
    }

    const tasks = await Task.find({
      assignedTo: req.user.id,
      priority
    });

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// dashbaord .. total assign task , total complete , pending , inprogress , 
exports.userDashboard = async (req, res) => {
  try {
    const userId = req.user.id;

    const totalAssigned = await Task.countDocuments({ assignedTo: userId });

    const completed = await Task.countDocuments({
      assignedTo: userId,
      status: "completed"
    });

    const pending = await Task.countDocuments({
      assignedTo: userId,
      status: "pending"
    });

    const inProgress = await Task.countDocuments({
      assignedTo: userId,
      status: "in-progress"
    });

    res.status(200).json({
      success: true,
      dashboard: {
        totalAssigned,
        completed,
        pending,
        inProgress
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

