import AllowanceRequest from '../models/AllowanceRequest.js';
import User from '../models/User.js';
import nodemailer from 'nodemailer';


const createRequest = async (req, res) => {
  try {
    const { userId, amount, description } = req.body;
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const request = await AllowanceRequest.create({ 
      user: userId, 
      amount, 
      description 
    });

    await sendEmailNotification(user.name, amount, description, request.date);
    
    res.status(201).json({
      success: true,
      data: request
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};


const getRequests = async (req, res) => {
  try {
    const requests = await AllowanceRequest.find().populate('user', 'name email department');
    res.status(200).json({
      success: true,
      data: requests
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};


const updateRequestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const request = await AllowanceRequest.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).populate('user', 'name email department');
    
    if (!request) {
      return res.status(404).json({ 
        success: false,
        message: 'Request not found' 
      });
    }
    
    res.status(200).json({
      success: true,
      data: request
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

const deleteRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const request = await AllowanceRequest.findByIdAndDelete(id);
    
    if (!request) {
      return res.status(404).json({ 
        success: false,
        message: 'Request not found' 
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Request deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};


const sendEmailNotification = async (employeeName, amount, description, date) => {
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.HR_EMAIL,
    subject: `New Allowance Request from ${employeeName}`,
    html: `
      <h2>New Allowance Request</h2>
      <p><strong>Employee:</strong> ${employeeName}</p>
      <p><strong>Amount:</strong> $${amount}</p>
      <p><strong>Description:</strong> ${description}</p>
      <p><strong>Date:</strong> ${new Date(date).toLocaleDateString()}</p>
      <p>Please review this request in the admin panel.</p>
    `
  };

  await transporter.sendMail(mailOptions);
};

export {
  createRequest,
  getRequests,
  updateRequestStatus,
  deleteRequest
};
