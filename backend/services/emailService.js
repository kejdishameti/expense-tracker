const SibApiV3Sdk = require('@sendinblue/client');

const sendBudgetAlert = async (totalExpenses, budgetLimit) => {
  try {
    // Configure API
    const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();
    apiInstance.setApiKey(
      SibApiV3Sdk.TransactionalEmailsApiApiKeys.apiKey,
      process.env.EMAIL_API_KEY
    );

    // Email content
    const sendSmtpEmail = {
      sender: { email: process.env.EMAIL_FROM, name: 'Expense Tracker' },
      to: [{ email: process.env.EMAIL_TO }],
      subject: 'Budget Alert: Spending Limit Exceeded',
      htmlContent: `
        <html>
          <body style="font-family: Arial, sans-serif; padding: 20px;">
            <h2 style="color: #dc3545;">Budget Alert!</h2>
            <p>Your total expenses have exceeded the budget limit.</p>
            <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0;">
              <p><strong>Total Expenses:</strong> $${totalExpenses.toFixed(2)}</p>
              <p><strong>Budget Limit:</strong> $${budgetLimit}</p>
              <p><strong>Over Budget By:</strong> $${(totalExpenses - budgetLimit).toFixed(2)}</p>
            </div>
            <p>Please review your expenses and adjust your spending accordingly.</p>
          </body>
        </html>
      `
    };

    // Send email
    const result = await apiInstance.sendTransacEmail(sendSmtpEmail);
    console.log('Budget alert email sent successfully');
    return { ok: true, data: result };
    
  } catch (error) {
    console.error('Failed to send email:', error.message);
    return { ok: false, error: error.message };
  }
};

module.exports = { sendBudgetAlert };