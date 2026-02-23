// amplify/functions/send-email/handler.ts
import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";
import type { Handler } from 'aws-lambda';

const sesClient = new SESClient({ region: "us-east-2" });

// This is your "Logic" function
const handleContactForm = async (body: any) => {
    const orgEmailMap: Record<string, string> = {
        east: "11eastconf@gmail.com",
        alachua: "alachuacentraldistrictlay@gmail.com",
        south: "contact@southdistrict.org",
        suwannee: "contact@suwanneenorth.org"
    };

    const { firstName, lastName, email, phone, subject, message, org } = body;
    const officeEmail = orgEmailMap[org] || orgEmailMap.east;

    const params = {
        Source: officeEmail,
        Destination: {
            ToAddresses: [email],
            CcAddresses: [officeEmail]
        },
        Message: {
            Subject: { Data: `[${org.toUpperCase()}] ${subject}` },
            Body: {
                Html: {
                    Data: `
                        <h2>New Message for ${org.toUpperCase()} District</h2>
                        <p><strong>From:</strong> ${firstName} ${lastName} (${email})</p>
                        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
                        <hr />
                        <p><strong>Message:</strong></p>
                        <p>${message}</p>
                    `
                }
            }
        },
        ReplyToAddresses: [email]
    };

    const command = new SendEmailCommand(params);
    const result = await sesClient.send(command);
    return { success: true, messageId: result.MessageId };
};

// This is the ONLY thing AWS Lambda looks for
export const handler: Handler = async (event: { body: any; }) => {
    try {
        const body = JSON.parse(event.body || '{}');
        const result = await handleContactForm(body);

        return {
            statusCode: 200,
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "Content-Type",
            },
            body: JSON.stringify(result),
        };
    } catch (error: any) {
        console.error("Error:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: error.message }),
        };
    }
};