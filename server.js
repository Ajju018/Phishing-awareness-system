const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Phishing quiz data
const phishingQuizzes = [
  {
    id: 1,
    type: 'email',
    title: 'Suspicious Email',
    content: {
      from: 'security@bank-urgent.com',
      subject: 'URGENT: Your account will be closed in 24 hours!',
      body: `Dear Customer,

We have detected suspicious activity on your account. To prevent closure, please verify your account immediately by clicking the link below:

https://bank-verify-now.com/secure-login

If you do not verify within 24 hours, your account will be permanently closed.

Thank you,
Bank Security Team`
    },
    isPhishing: true,
    explanation: 'This is a phishing email! Red flags: urgent language, suspicious domain (bank-urgent.com), pressure tactics, and request for immediate action.'
  },
  {
    id: 2,
    type: 'email',
    title: 'Legitimate Email',
    content: {
      from: 'noreply@github.com',
      subject: 'New sign-in to your GitHub account',
      body: `Hello,

We noticed a new sign-in to your GitHub account from a new device or location.

Location: New York, USA
Device: Chrome on Windows
Time: ${new Date().toLocaleString()}

If this was you, you can safely ignore this email.

If you don't recognize this activity, please secure your account immediately:
https://github.com/settings/security

GitHub Security Team`
    },
    isPhishing: false,
    explanation: 'This is a legitimate security notification. It provides specific details, doesn\'t pressure you, and uses the official GitHub domain.'
  },
  {
    id: 3,
    type: 'email',
    title: 'Suspicious Email',
    content: {
      from: 'paypal-support@paypall.com',
      subject: 'Account Suspension Notice',
      body: `Dear PayPal User,

Your account has been temporarily suspended due to security concerns. To restore access, please confirm your account details:

1. Click here to verify: http://paypall.com/verify-account
2. Enter your password and credit card information

This is a one-time verification process.

PayPal Security`
    },
    isPhishing: true,
    explanation: 'This is phishing! Red flags: misspelled domain (paypall.com instead of paypal.com), HTTP instead of HTTPS, asking for sensitive information via email.'
  },
  {
    id: 4,
    type: 'email',
    title: 'Legitimate Email',
    content: {
      from: 'notifications@amazon.com',
      subject: 'Your Amazon order has shipped',
      body: `Hello,

Your recent order (#123-4567890-1234567) has shipped!

Estimated delivery: Tomorrow by 8 PM

Track your package: https://www.amazon.com/your-orders

Thank you for shopping with Amazon!`
    },
    isPhishing: false,
    explanation: 'This is legitimate. It uses the official Amazon domain, provides specific order information, and doesn\'t ask for sensitive data.'
  },
  {
    id: 5,
    type: 'email',
    title: 'Suspicious Email',
    content: {
      from: 'microsoft-security@microsoft-support.net',
      subject: 'Action Required: Verify Your Microsoft Account',
      body: `Important Security Alert!

Your Microsoft account requires immediate verification. We detected unusual login attempts.

Verify now: https://microsoft-support.net/verify-account

Enter your password and security questions to continue.

Microsoft Security Team
(Do not reply to this email)`
    },
    isPhishing: true,
    explanation: 'This is phishing! Red flags: suspicious domain (microsoft-support.net), urgent language, asking for password via email link.'
  },
  {
    id: 6,
    type: 'email',
    title: 'Legitimate Email',
    content: {
      from: 'no-reply@accounts.google.com',
      subject: 'Security alert: New sign-in',
      body: `Hi,

A new sign-in on Windows device
We noticed a new sign-in on a Windows device. If this was you, you don't need to do anything. If not, we'll help you secure your account.

Time: ${new Date().toLocaleString()}
Location: New York, USA

Review activity: https://myaccount.google.com/security

Google Account Team`
    },
    isPhishing: false,
    explanation: 'This is legitimate. Official Google domain, provides specific details, and directs to the official Google account security page.'
  }
];

// Educational content
const educationalContent = {
  whatIsPhishing: {
    title: 'What is Phishing?',
    content: `Phishing is a cybercrime where attackers impersonate legitimate organizations to trick individuals into revealing sensitive information such as:
- Passwords
- Credit card numbers
- Social Security numbers
- Bank account details

Attackers use email, text messages, or phone calls to create a sense of urgency and manipulate victims into taking immediate action.`
  },
  redFlags: {
    title: 'Red Flags to Watch For',
    content: `Common signs of phishing attempts:
1. **Urgent or threatening language** - "Act now or your account will be closed!"
2. **Suspicious sender addresses** - Check for misspellings or unusual domains
3. **Generic greetings** - "Dear Customer" instead of your name
4. **Requests for sensitive information** - Legitimate companies never ask for passwords via email
5. **Suspicious links** - Hover over links to check the actual URL
6. **Poor grammar and spelling** - Professional companies have quality control
7. **Unexpected attachments** - Be wary of files you didn't request
8. **Too good to be true** - Offers that seem unrealistic are often scams`
  },
  howToProtect: {
    title: 'How to Protect Yourself',
    content: `Best practices to avoid falling victim to phishing:
1. **Verify the sender** - Check email addresses carefully, look for misspellings
2. **Don't click suspicious links** - Hover over links to see the actual destination
3. **Use official websites** - Type URLs directly or use bookmarks
4. **Enable two-factor authentication** - Adds an extra layer of security
5. **Keep software updated** - Security patches protect against known vulnerabilities
6. **Be skeptical** - If something seems off, verify through official channels
7. **Report phishing** - Forward suspicious emails to your IT department or report to authorities
8. **Educate yourself** - Stay informed about current phishing tactics`
  },
  typesOfPhishing: {
    title: 'Types of Phishing Attacks',
    content: `Different types of phishing attacks:
1. **Email Phishing** - Most common, uses fake emails from trusted sources
2. **Spear Phishing** - Targeted attacks on specific individuals or organizations
3. **Whaling** - Targets high-profile executives or important individuals
4. **Smishing** - Phishing via SMS/text messages
5. **Vishing** - Phishing via voice calls
6. **Pharming** - Redirects users to fake websites even with correct URLs
7. **Clone Phishing** - Copies legitimate emails and replaces links with malicious ones`
  }
};

// API Routes
app.get('/api/quizzes', (req, res) => {
  res.json(phishingQuizzes);
});

app.get('/api/quizzes/:id', (req, res) => {
  const quiz = phishingQuizzes.find(q => q.id === parseInt(req.params.id));
  if (quiz) {
    res.json(quiz);
  } else {
    res.status(404).json({ error: 'Quiz not found' });
  }
});

app.get('/api/education', (req, res) => {
  res.json(educationalContent);
});

app.post('/api/check-answer', (req, res) => {
  const { quizId, userAnswer } = req.body;
  const quiz = phishingQuizzes.find(q => q.id === quizId);
  
  if (!quiz) {
    return res.status(404).json({ error: 'Quiz not found' });
  }
  
  const isCorrect = (userAnswer === quiz.isPhishing);
  
  res.json({
    correct: isCorrect,
    explanation: quiz.explanation,
    correctAnswer: quiz.isPhishing ? 'phishing' : 'legitimate'
  });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Phishing Awareness Bot server running on http://localhost:${PORT}`);
});

