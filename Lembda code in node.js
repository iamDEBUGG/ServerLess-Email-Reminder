import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";

const sesClient = new SESClient({ region: process.env.AWS_REGION });

export const handler = async (event) => {
  const params = {
    Destination: { ToAddresses: [process.env.DESTINATION_EMAIL] },
    Message: {
      Subject: { Data: "Reminder Email" },
      Body: { Text: { Data: "Hello! This is your scheduled reminder email." } },
    },
    Source: process.env.SOURCE_EMAIL, // Ensure this is verified in AWS SES
  };

  try {
    const command = new SendEmailCommand(params);
    await sesClient.send(command);
    console.log("Email sent successfully!");
    return { statusCode: 200, body: JSON.stringify({ message: "Email sent successfully!" }) };
  } catch (error) {
    console.error("Failed to send email:", error);
    return { statusCode: 500, body: JSON.stringify({ message: "Failed to send email", error }) };
  }
};
