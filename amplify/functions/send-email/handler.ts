// 1. Map the organization to the verified Gmail
const orgEmailMap = {
    east: "11eastconf@gmail.com",
    alachua: "alachuacentraldeistrict@gmail.com",
    south: "contact@southdistrict.org",
    suwannee: "contact@suwanneenorth.org"
};

// 2. Extract all fields from the form body
const { firstName, lastName, email, phone, subject, message, org } = body;
const officeEmail = orgEmailMap[org] || orgEmailMap.east;

// 3. Build the payload
const params = {
    Source: officeEmail,
    Destination: {
        ToAddresses: [email],    // User gets confirmation
        CcAddresses: [officeEmail] // District gets the full details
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
                    <hr />
                    <p><em>A copy of this message has been sent to the district office and the user.</em></p>
                `
            }
        }
    },
    ReplyToAddresses: [email] // If the office hits 'Reply', it goes to the user
};