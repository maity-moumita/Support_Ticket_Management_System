const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");

const User = require("./models/user.model");

dotenv.config();

const createUser = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);

        const hashedPassword = await bcrypt.hash("user12@", 10);

        await User.findOneAndUpdate(
            { email: "user1@gmail.com" },
            {
                name: "User_1",
                email: "user1@gmail.com",
                password: hashedPassword
            },
            {
                upsert: true,
                new: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        console.log("Default user created/updated successfully");

        await mongoose.disconnect();

    } catch (error) {
        console.log(error.message);
        process.exitCode = 1;
    }
};

createUser();