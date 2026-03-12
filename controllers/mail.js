const nodemailer = require('nodemailer');
const logger = require('../utils/logger');
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.VALIDATION_EMAIL,
        pass: process.env.VALIDATION_EMAIL_PASSWORD,
    },
});

const mailData = {
    from: process.env.VALIDATION_EMAIL,
    to: process.env.TO_EMAIL,
    subject: 'Account Verification'
}

module.exports.sendEmailVerificationLink = function (user, verificationToken, req, callback) {
    let bodycontent = `Hi ${user.username}, Please verify your Seekers Account <br> <br>`;
    bodycontent += `Verification URL <br>  ${req.headers.host}/verify?user=${user._id}&token=${verificationToken}`;

    mailData.to = user.email;
    mailData.html = bodycontent;

    transporter.sendMail(mailData, function (error, info) {
        if (error) {
            logger.error(error, 'Email send error');
            callback(error);
        } else {
            logger.info('Email sent: %s', info.response);
            callback(200);
        }
    });
}