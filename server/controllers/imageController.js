import userModel from "../models/userModel.js";
import FormData from "form-data";
import axios from "axios";

export const imageGenerator = async (req, res) => {
  try {
    const { userId, prompt } = req.body;

    // check user & prompt
    const user = await userModel.findById(userId);
    if (!user || !prompt) {
      return res.json({ success: false, message: "Missing Details" });
    }

    if (user.creditBalance <= 0) {
      return res.json({
        success: false,
        message: "No credit balance",
        creditBalance: user.creditBalance,
      });
    }

    // prepare form-data
    const formData = new FormData();
    formData.append("prompt", prompt);

    // call ClipDrop Text-to-Image API
    const { data } = await axios.post(
      "https://clipdrop-api.co/text-to-image/v1",
      formData,
      {
        headers: {
          ...formData.getHeaders(),
          "x-api-key": process.env.CLIPDROP_API,
        },
        responseType: "arraybuffer", // because image return hoti hai
      }
    );

    // convert to base64
    const base64Image = Buffer.from(data, "binary").toString("base64");
    const resultImage = `data:image/png;base64,${base64Image}`;

    // update credits
    await userModel.findByIdAndUpdate(user._id, {
      creditBalance: user.creditBalance - 1,
    });

    res.json({
      success: true,
      message: "Image Generated",
      creditBalance: user.creditBalance - 1,
      resultImage,
    });
  } catch (error) {
    console.log(error.response?.data?.toString() || error.message);
    res.json({ success: false, message: error.message });
  }
};
