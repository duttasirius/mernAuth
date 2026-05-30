export const PASSWORD_RESET_TEMPLATE = `

<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">

<head>
  <title>Password Reset</title>
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600&display=swap" rel="stylesheet" type="text/css">
  <style type="text/css">
    body {
      margin: 0;
      padding: 0;
      font-family: 'Open Sans', sans-serif;
      background: #E5E5E5;
    }

    table, td {
      border-collapse: collapse;
    }

    .container {
      width: 100%;
      max-width: 500px;
      margin: 70px 0px;
      background-color: #ffffff;
    }

    .main-content {
      padding: 48px 30px 40px;
      color: #000000;
    }

    .button {
      width: 100%;
      background: #22D172;
      text-decoration: none;
      display: inline-block;
      padding: 10px 0;
      color: #fff;
      font-size: 14px;
      text-align: center;
      font-weight: bold;
      border-radius: 7px;
    }

    @media only screen and (max-width: 480px) {
      .container {
        width: 80% !important;
      }

      .button {
        width: 50% !important;
      }
    }
  </style>
</head>

<body>
  <table width="100%" cellspacing="0" cellpadding="0" border="0" align="center" bgcolor="#F6FAFB">
    <tbody>
      <tr>
        <td valign="top" align="center">
          <table class="container" width="600" cellspacing="0" cellpadding="0" border="0">
            <tbody>
              <tr>
                <td class="main-content">
                  <table width="100%" cellspacing="0" cellpadding="0" border="0">
                    <tbody>
                      <tr>
                        <td style="padding: 0 0 24px; font-size: 18px; line-height: 150%; font-weight: bold;">
                          Forgot your password?
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 0 0 10px; font-size: 14px; line-height: 150%;">
                          We received a password reset request for your account: <span style="color: #4C83EE;">{{email}}</span>.
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 0 0 16px; font-size: 14px; line-height: 150%; font-weight: 700;">
                          Use the OTP below to reset the password.
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 0 0 24px;">
                          <p class="button" >{{otp}}</p>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 0 0 10px; font-size: 14px; line-height: 150%;">
                          The password reset otp is only valid for the next 15 minutes.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>
        </td>
      </tr>
    </tbody>
  </table>
</body>
</html>
`;

export const WELCOME_TEMPLATE = `

<!DOCTYPE html>

<html>

<head>
  <meta charset="UTF-8">
  <title>Welcome</title>

  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">

  <style>
    body {
      margin: 0;
      padding: 0;
      background: #f5f2eb;
      font-family: 'Inter', sans-serif;
    }

    table,
    td {
      border-collapse: collapse;
    }

    .container {
      width: 100%;
      max-width: 620px;
      margin: 50px auto;
      background: #ffffff;
      border: 1px solid #e7e2d8;
    }

    .hero {
      background: #111111;
      padding: 70px 40px;
      text-align: center;
    }

    .hero h1 {
      margin: 0;
      color: #d4af37;
      font-size: 42px;
      font-family: 'Cormorant Garamond', serif;
      font-weight: 700;
      letter-spacing: 1px;
    }

    .hero p {
      color: #d1d5db;
      margin-top: 12px;
      font-size: 15px;
      letter-spacing: 2px;
      text-transform: uppercase;
    }

    .content {
      padding: 55px 45px;
    }

    .welcome {
      font-size: 18px;
      color: #111827;
      margin-bottom: 18px;
      font-weight: 600;
    }

    .text {
      font-size: 15px;
      line-height: 30px;
      color: #4b5563;
    }

    .divider {
      width: 80px;
      height: 2px;
      background: #d4af37;
      margin: 35px auto;
    }

    .quote-box {
      background: #faf8f3;
      border-left: 4px solid #d4af37;
      padding: 25px;
      margin: 35px 0;
    }

    .quote {
      font-size: 17px;
      line-height: 30px;
      color: #374151;
      font-style: italic;
      font-family: 'Cormorant Garamond', serif;
    }

    .button {
      display: inline-block;
      background: #111111;
      color: #ffffff !important;
      text-decoration: none;
      padding: 14px 36px;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 1px;
      margin-top: 10px;
    }

    .center {
      text-align: center;
    }

    .footer {
      background: #faf8f3;
      padding: 30px;
      text-align: center;
      color: #6b7280;
      font-size: 13px;
      border-top: 1px solid #ece7de;
    }

    @media only screen and (max-width: 600px) {

      .content,
      .hero {
        padding: 35px 25px;
      }

      .hero h1 {
        font-size: 32px;
      }
    }
  </style>

</head>

<body>

  <table width="100%">
    <tr>
      <td align="center">


    <table class="container">

      <tr>
        <td class="hero">
          <h1>Welcome</h1>
          <p>Exclusive Access Granted</p>
        </td>
      </tr>

      <tr>
        <td class="content">

          <div class="welcome">
            Dear {{name}},
          </div>

          <div class="text">
            We are delighted to welcome you to our distinguished community.

            Your account has been successfully activated, granting you access to a carefully curated experience designed for collectors, enthusiasts, and explorers alike.
          </div>

          <div class="divider"></div>

          <div class="quote-box">
            <div class="quote">
              "Every remarkable discovery begins with curiosity."
            </div>
          </div>

          <div class="text">
            Explore rare collections, uncover fascinating stories, and engage with extraordinary artifacts that connect the past with the present.
          </div>

          <div class="center">
            <a href="{{websiteUrl}}" class="button">
              BEGIN EXPLORING
            </a>
          </div>

        </td>
      </tr>

      <tr>
        <td class="footer">
          © 2026 Your Auction House<br>
          Preserving History • Celebrating Heritage
        </td>
      </tr>

    </table>

  </td>
</tr>


  </table>

</body>
</html>

`;
