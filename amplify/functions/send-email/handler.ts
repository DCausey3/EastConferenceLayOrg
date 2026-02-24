// amplify/functions/send-email/handler.ts
import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";
import type { Handler } from 'aws-lambda';

const sesClient = new SESClient({ region: "us-east-2" });

// This is your "Logic" function
const handleContactForm = async (body: any) => {
    const orgEmailMap: Record<string, string> = {
        east: "Eastconlay@gmail.com",
        alachua: "alachuacentraldistrictlay@gmail.com",
        south: "contact@southdistrict.org",
        suwannee: "contact@suwanneenorth.org"
    };
    const orgNameMap: Record<string, string> = {
        east: "East Conference Lay Organization",
        alachua: "Alachua Central District",
        south: "South District Lay Organization",
        suwannee: "Suwannee North District"
    };



    const { firstName, lastName, email, phone, subject, message, org } = body;
    const officeEmail = orgEmailMap[org] || orgEmailMap.east;
    const districtName = orgNameMap[org] || "East Conference Lay Organization";

    const params = {
        Source: `"${districtName}" <info@eastconferencelay.org>`,
        Destination: {
            ToAddresses: [email],
            CcAddresses: [officeEmail]
        },
        Message: {
            Subject: { Data: ` ${firstName} ${lastName} - ${org.toUpperCase()}` },
            Body: {
                Html: {
                    Data: `
                    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 8px; overflow: hidden;">
                        <div style="background-color: #004a99; color: #ffffff; padding: 20px; text-align: center;">
                           <h1 style="margin: 0; font-size: 24px;">${districtName}</h1>
    <p style="margin: 5px 0 0; opacity: 0.9;">Official Correspondence</p>
                        </div>
                        
                        <div style="padding: 30px; background-color: #ffffff;">
                            <h2 style="color: #004a99; border-bottom: 2px solid #f4f4f4; padding-bottom: 10px;">New Inquiry Details</h2>
                            
                            <table style="width: 100%; border-collapse: collapse;">
                                <tr>
                                    <td style="padding: 10px 0; font-weight: bold; width: 30%;">From:</td>
                                    <td style="padding: 10px 0;">${firstName} ${lastName}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 10px 0; font-weight: bold;">Email:</td>
                                    <td style="padding: 10px 0;"><a href="mailto:${email}" style="color: #004a99; text-decoration: none;">${email}</a></td>
                                </tr>
                                <tr>
                                    <td style="padding: 10px 0; font-weight: bold;">Phone:</td>
                                    <td style="padding: 10px 0;">${phone || 'Not provided'}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 10px 0; font-weight: bold;">Subject:</td>
                                    <td style="padding: 10px 0;">${subject}</td>
                                </tr>
                            </table>

                            <div style="margin-top: 25px; padding: 20px; background-color: #f9f9f9; border-left: 4px solid #004a99; font-style: italic;">
                                <p style="margin: 0;">"${message}"</p>
                            </div>
                        </div>

                        <div style="background-color: #f4f4f4; padding: 15px; text-align: center; font-size: 12px; color: #777;">
                            <p style="margin: 0;">This is an automated message from the East Conference Lay Organization website.</p>
                            <p style="margin: 5px 0 0;">Please click 'Reply' to respond directly to the inquirer.</p>
                        </div>
                    </div>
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