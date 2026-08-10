const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

const sendEmail = async (req, res) => {
  try {
     
    const { name, email, subject, message } = req.body;
    

    if (!name || !email || !message) {
      return res.status(400).json({success: false,message: "All fields are required", });
    }
 
    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM,
      to: [process.env.EMAIL_TO],
      subject: `New message from ${name}`,
      html: `
        <h2>New Contact Message</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
         <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });
    

    if (error) {
      console.error("Resend Error:", error);
      return res.status(400).json({success: false, error,});
    }
    
    
    return res.status(200).json({ success: true,message: "Email sent successfully",data,});


  }catch (error) {
    console.error("Server Error:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

module.exports = {
  sendEmail,
};