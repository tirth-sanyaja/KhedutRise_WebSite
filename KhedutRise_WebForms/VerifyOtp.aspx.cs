using System;
using System.Data;
using System.Data.SqlClient;
using System.Web.UI;

namespace KhedutRise
{
    // Dedicated, standalone Email OTP Verification page for Registration and 2FA Login
    public partial class VerifyOtp : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            if (!IsPostBack)
            {
                InitializePage();
            }
        }

        private void InitializePage()
        {
            string purpose   = (Request.QueryString["purpose"] ?? "REGISTER").Trim().ToUpper();
            string email     = (Request.QueryString["email"] ?? "").Trim().ToLower();
            string returnUrl = Request.QueryString["returnUrl"] ?? "";

            hfPurpose.Value = purpose;

            if (purpose == "LOGIN")
            {
                string ident = Session["PendingLoginIdent"] != null 
                    ? Session["PendingLoginIdent"].ToString() 
                    : (Request.QueryString["ident"] ?? "").Trim();
                string role = Session["PendingLoginRole"] != null 
                    ? Session["PendingLoginRole"].ToString() 
                    : (Request.QueryString["role"] ?? "Farmer").Trim();
                string loginEmail = Session["PendingLoginEmail"] != null 
                    ? Session["PendingLoginEmail"].ToString() 
                    : email;

                if (string.IsNullOrEmpty(ident) || string.IsNullOrEmpty(loginEmail))
                {
                    Response.Redirect("Login.aspx");
                    return;
                }

                hfIdent.Value = ident;
                hfRole.Value  = role;
                hfEmail.Value = loginEmail;
                int loginCool = EmailOtpService.GetCooldownRemaining(loginEmail, "LOGIN");
                hfCooldownRemaining.Value = (loginCool > 0 ? loginCool : 60).ToString();

                divTargetEmail.InnerText = EmailOtpService.MaskEmail(loginEmail);
                badgePurpose.InnerHtml = string.Format(
                    "<i class='bi bi-shield-lock-fill me-1 text-success'></i> Two-Step Sign In Verification ({0})", 
                    role);
                hlBack.NavigateUrl = EmailOtpService.IsSafeLocalReturnUrl(returnUrl)
                    ? "~/Login.aspx?returnUrl=" + Server.UrlEncode(returnUrl)
                    : "~/Login.aspx";
                hlBack.Text = "<i class='bi bi-arrow-left me-1'></i> Back to Sign In";
            }
            else if (purpose == "ACTIVATE")
            {
                if (string.IsNullOrEmpty(email))
                {
                    Response.Redirect("Login.aspx");
                    return;
                }

                DataTable dtUser = DbHelper.ExecuteQuery(
                    "SELECT TOP 1 UserId, FullName, UserRole, Status FROM Users WHERE LOWER(Email) = @Email",
                    new SqlParameter[] { new SqlParameter("@Email", email) });

                if (dtUser == null || dtUser.Rows.Count == 0)
                {
                    Response.Redirect("SelectRole.aspx");
                    return;
                }

                DataRow uRow = dtUser.Rows[0];
                string status   = uRow["Status"] != DBNull.Value ? uRow["Status"].ToString().Trim() : "";
                string userRole = uRow["UserRole"] != DBNull.Value ? uRow["UserRole"].ToString().Trim() : (Request.QueryString["role"] ?? "Farmer");
                string fullName = uRow["FullName"] != DBNull.Value ? uRow["FullName"].ToString().Trim() : "Valued Member";

                if (status.Equals("Verified", StringComparison.OrdinalIgnoreCase))
                {
                    Response.Redirect("Login.aspx");
                    return;
                }

                hfEmail.Value = email;
                hfRole.Value  = userRole;

                // Automatically send an activation OTP if none was sent recently
                int coolRem;
                if (!EmailOtpService.HasRecentActiveOtp(email, "ACTIVATE", out coolRem))
                {
                    OtpRequestResult otpReq = EmailOtpService.GenerateAndSendEmailOtp(email, "ACTIVATE", Request.UserHostAddress, fullName);
                    if (otpReq.Success)
                    {
                        ShowSuccess("Verification code sent to " + EmailOtpService.MaskEmail(email) + ". Enter it below to activate your account.");
                        coolRem = 60;
                    }
                    else
                    {
                        ShowError(otpReq.Message);
                        if (otpReq.CooldownRemainingSeconds > 0) coolRem = otpReq.CooldownRemainingSeconds;
                    }
                }
                hfCooldownRemaining.Value = (coolRem > 0 ? coolRem : 60).ToString();

                divTargetEmail.InnerText = EmailOtpService.MaskEmail(email);
                badgePurpose.InnerHtml = string.Format(
                    "<i class='bi bi-envelope-check-fill me-1 text-success'></i> Account Email Activation ({0})",
                    userRole);
                hlBack.NavigateUrl = "~/Login.aspx";
                hlBack.Text = "<i class='bi bi-arrow-left me-1'></i> Back to Sign In";
            }
            else // REGISTER
            {
                PendingRegistration pending = Session["PendingRegistration"] as PendingRegistration;

                if (pending == null && !string.IsNullOrEmpty(email))
                {
                    // Fallback recovery from UserOTPs.GatewayResponse if session was dropped
                    string fetchRegSql = @"SELECT TOP 1 GatewayResponse FROM UserOTPs 
                                           WHERE LOWER(Email) = @Email AND OTPPurpose = 'REGISTER' 
                                           ORDER BY OTPCreatedAt DESC";
                    object payloadObj = DbHelper.ExecuteScalar(fetchRegSql, new SqlParameter[] { new SqlParameter("@Email", email) });
                    if (payloadObj != null && payloadObj != DBNull.Value)
                    {
                        pending = PendingRegistration.Deserialize(payloadObj.ToString());
                        if (pending != null)
                        {
                            Session["PendingRegistration"] = pending;
                        }
                    }
                }

                if (pending == null && string.IsNullOrEmpty(email))
                {
                    // No pending registration in session or DB -> redirect to role selection
                    Response.Redirect("SelectRole.aspx");
                    return;
                }

                string regEmail = pending != null ? pending.Email : email;
                string regRole  = pending != null ? pending.Role : (Request.QueryString["role"] ?? "Farmer");

                hfEmail.Value = regEmail;
                hfRole.Value  = regRole;
                int regCool = EmailOtpService.GetCooldownRemaining(regEmail, "REGISTER");
                hfCooldownRemaining.Value = (regCool > 0 ? regCool : 60).ToString();

                divTargetEmail.InnerText = EmailOtpService.MaskEmail(regEmail);
                badgePurpose.InnerHtml = string.Format(
                    "<i class='bi bi-person-check-fill me-1 text-success'></i> New {0} Account Verification", 
                    regRole);
                string backBase = GetRegisterUrl(regRole);
                hlBack.NavigateUrl = EmailOtpService.IsSafeLocalReturnUrl(returnUrl)
                    ? backBase + "?returnUrl=" + Server.UrlEncode(returnUrl)
                    : backBase;
                hlBack.Text = string.Format("<i class='bi bi-arrow-left me-1'></i> Back to {0} Registration", regRole);
            }
        }

        private string GetRegisterUrl(string role)
        {
            switch (role)
            {
                case "Buyer":    return "~/RegisterBuyer.aspx";
                case "Operator": return "~/RegisterOperator.aspx";
                default:         return "~/RegisterFarmer.aspx";
            }
        }

        protected void btnConfirmOtp_Click(object sender, EventArgs e)
        {
            Page.Validate("OtpVerify");
            if (!Page.IsValid) return;

            string otp     = (txtOtpCode.Text ?? "").Trim();
            string purpose = hfPurpose.Value;

            if (purpose == "LOGIN")
            {
                string ident = hfIdent.Value;
                string role  = hfRole.Value;

                OtpVerificationResult result = EmailOtpService.VerifyLoginOtp(ident, otp, role);

                if (!result.Success)
                {
                    ShowError(result.Message);
                    txtOtpCode.Text = string.Empty;
                    txtOtpCode.Focus();
                    return;
                }

                // Create Authenticated Session
                Session["UserId"]     = result.UserId;
                Session["UserName"]   = result.FullName;
                Session["UserRole"]   = result.UserRole;
                Session["UserMobile"] = result.MobileNo;
                Session["UserEmail"]  = result.Email;

                // Clear temporary login session
                Session["PendingLoginIdent"] = null;
                Session["PendingLoginRole"]  = null;
                Session["PendingLoginEmail"] = null;

                string returnUrl = Request.QueryString["returnUrl"];
                if (EmailOtpService.IsSafeLocalReturnUrl(returnUrl))
                {
                    Response.Redirect(returnUrl);
                    return;
                }

                RedirectToDashboard(result.UserRole);
            }
            else if (purpose == "ACTIVATE")
            {
                string email = hfEmail.Value.Trim().ToLower();
                OtpVerificationResult result = EmailOtpService.VerifyEmailOtp(email, otp, "ACTIVATE");

                if (!result.Success)
                {
                    ShowError(result.Message);
                    txtOtpCode.Text = string.Empty;
                    txtOtpCode.Focus();
                    return;
                }

                DataTable dtUser = DbHelper.ExecuteQuery(
                    "SELECT TOP 1 UserId, FullName, MobileNo, Email, UserRole FROM Users WHERE LOWER(Email) = @Email",
                    new SqlParameter[] { new SqlParameter("@Email", email) });

                if (dtUser == null || dtUser.Rows.Count == 0)
                {
                    ShowError("User account could not be located. Please register again.");
                    return;
                }

                DataRow u = dtUser.Rows[0];
                int userId       = Convert.ToInt32(u["UserId"]);
                string fullName  = u["FullName"] != DBNull.Value ? u["FullName"].ToString().Trim() : "Member";
                string role      = u["UserRole"] != DBNull.Value ? u["UserRole"].ToString().Trim() : "Farmer";
                string mobileNo  = u["MobileNo"] != DBNull.Value ? u["MobileNo"].ToString().Trim() : "";
                string userEmail = u["Email"] != DBNull.Value ? u["Email"].ToString().Trim() : email;

                DbHelper.ExecuteNonQuery("UPDATE Users SET Status = 'Verified' WHERE UserId = @Id",
                    new SqlParameter[] { new SqlParameter("@Id", userId) });

                Session["UserId"]     = userId;
                Session["UserName"]   = fullName;
                Session["UserRole"]   = role;
                Session["UserMobile"] = mobileNo;
                Session["UserEmail"]  = userEmail;

                try
                {
                    string welcomeErr;
                    EmailService.SendWelcomeEmail(userEmail, fullName, role, out welcomeErr);
                }
                catch { }

                ShowSuccess("Email verified and account activated! Redirecting to your workspace...");
                RedirectToDashboard(role, Request.QueryString["returnUrl"]);
            }
            else // REGISTER
            {
                string email = hfEmail.Value.Trim().ToLower();

                // Reconstruct pending registration from Session or durable UserOTPs.GatewayResponse
                PendingRegistration pending = Session["PendingRegistration"] as PendingRegistration;
                if (pending == null)
                {
                    string fetchRegSql = @"SELECT TOP 1 GatewayResponse FROM UserOTPs 
                                           WHERE LOWER(Email) = @Email AND OTPPurpose = 'REGISTER' 
                                           ORDER BY OTPCreatedAt DESC";
                    object payloadObj = DbHelper.ExecuteScalar(fetchRegSql, new SqlParameter[] { new SqlParameter("@Email", email) });
                    if (payloadObj != null && payloadObj != DBNull.Value)
                    {
                        pending = PendingRegistration.Deserialize(payloadObj.ToString());
                        if (pending != null)
                        {
                            Session["PendingRegistration"] = pending;
                        }
                    }
                }

                if (pending == null)
                {
                    string regRole = !string.IsNullOrEmpty(hfRole.Value) ? hfRole.Value : "Farmer";
                    ShowError(string.Format("Registration details not found or timed out. Please <a href='{0}' class='alert-link fw-bold'>fill the registration form again</a>.", ResolveUrl(GetRegisterUrl(regRole))));
                    return;
                }

                // Verify the OTP code entered by the user
                OtpVerificationResult result = EmailOtpService.VerifyEmailOtp(email, otp, "REGISTER");

                if (!result.Success)
                {
                    ShowError(result.Message);
                    txtOtpCode.Text = string.Empty;
                    txtOtpCode.Focus();
                    return;
                }

                // Clean mobile number
                string cleanMobile = EmailOtpService.CleanMobile(pending.MobileNo);

                // Check duplicate mobile number specifically
                var dtMob = DbHelper.ExecuteQuery(
                    "SELECT TOP 1 UserId FROM Users WHERE MobileNo = @Mob",
                    new SqlParameter[] { new SqlParameter("@Mob", cleanMobile) });

                if (dtMob != null && dtMob.Rows.Count > 0)
                {
                    ShowError(string.Format("The mobile number (+91 {0}) is already registered with an existing account. Please sign in or use a different number.", cleanMobile));
                    return;
                }

                // Check duplicate email specifically
                var dtEmail = DbHelper.ExecuteQuery(
                    "SELECT TOP 1 UserId FROM Users WHERE LOWER(Email) = LOWER(@Email)",
                    new SqlParameter[] { new SqlParameter("@Email", pending.Email) });

                if (dtEmail != null && dtEmail.Rows.Count > 0)
                {
                    ShowError(string.Format("The email address '{0}' is already registered with an existing account. Please sign in.", pending.Email));
                    return;
                }

                try
                {
                    string insertSql = @"INSERT INTO Users 
                        (FullName, MobileNo, Email, UserRole, Location, SpecificField, Status, PasswordHash, CreatedDate) 
                        VALUES (@Name, @Mobile, @Email, @Role, @Loc, @Specific, 'Verified', @PassHash, GETDATE())";

                    SqlParameter[] prms = new SqlParameter[]
                    {
                        new SqlParameter("@Name",     pending.FullName),
                        new SqlParameter("@Mobile",   cleanMobile),
                        new SqlParameter("@Email",    pending.Email),
                        new SqlParameter("@Role",     pending.Role),
                        new SqlParameter("@Loc",      pending.Location ?? "Gujarat"),
                        new SqlParameter("@Specific", pending.SpecificField ?? ""),
                        new SqlParameter("@PassHash", pending.PasswordHash)
                    };

                    DbHelper.ExecuteNonQuery(insertSql, prms);

                    // Retrieve generated UserId
                    object newId = DbHelper.ExecuteScalar(
                        "SELECT TOP 1 UserId FROM Users WHERE LOWER(Email) = LOWER(@Email) ORDER BY UserId DESC",
                        new SqlParameter[] { new SqlParameter("@Email", pending.Email) });

                    int userId = newId != null ? Convert.ToInt32(newId) : 0;

                    // Establish Authenticated Session
                    Session["UserId"]     = userId;
                    Session["UserName"]   = pending.FullName;
                    Session["UserRole"]   = pending.Role;
                    Session["UserMobile"] = cleanMobile;
                    Session["UserEmail"]  = pending.Email;

                    // Clear pending registration
                    Session["PendingRegistration"] = null;

                    // Send official Welcome Confirmation Email
                    try
                    {
                        string welcomeErr;
                        EmailService.SendWelcomeEmail(pending.Email, pending.FullName, pending.Role, out welcomeErr);
                    }
                    catch { }

                    ShowSuccess("Registration Successful! Your email has been verified. Welcome to KhedutRise! Redirecting to your dashboard...");
                    RedirectToDashboard(pending.Role, Request.QueryString["returnUrl"]);
                }
                catch (Exception ex)
                {
                    ShowError("Failed to activate account: " + ex.Message);
                }
            }
        }

        protected void btnResendOtp_Click(object sender, EventArgs e)
        {
            string purpose = hfPurpose.Value;
            string email   = hfEmail.Value.Trim().ToLower();

            if (purpose == "LOGIN")
            {
                string ident = hfIdent.Value;
                string role  = hfRole.Value;

                OtpRequestResult req = EmailOtpService.GenerateLoginEmailOtp(
                    ident,
                    email,
                    role,
                    Request.UserHostAddress);

                if (req.Success)
                {
                    ShowSuccess("A new 6-digit OTP has been sent to " + EmailOtpService.MaskEmail(email));
                    hfCooldownRemaining.Value = "60";
                }
                else
                {
                    ShowError(req.Message);
                    if (req.CooldownRemainingSeconds > 0)
                    {
                        hfCooldownRemaining.Value = req.CooldownRemainingSeconds.ToString();
                    }
                }
            }
            else if (purpose == "ACTIVATE")
            {
                OtpRequestResult req = EmailOtpService.GenerateAndSendEmailOtp(
                    email,
                    "ACTIVATE",
                    Request.UserHostAddress);

                if (req.Success)
                {
                    ShowSuccess("A new 6-digit verification code has been dispatched to " + EmailOtpService.MaskEmail(email));
                    hfCooldownRemaining.Value = "60";
                }
                else
                {
                    ShowError(req.Message);
                    if (req.CooldownRemainingSeconds > 0)
                    {
                        hfCooldownRemaining.Value = req.CooldownRemainingSeconds.ToString();
                    }
                }
            }
            else // REGISTER
            {
                PendingRegistration pending = Session["PendingRegistration"] as PendingRegistration;
                if (pending == null)
                {
                    string fetchRegSql = @"SELECT TOP 1 GatewayResponse FROM UserOTPs 
                                           WHERE LOWER(Email) = @Email AND OTPPurpose = 'REGISTER' 
                                           ORDER BY OTPCreatedAt DESC";
                    object payloadObj = DbHelper.ExecuteScalar(fetchRegSql, new SqlParameter[] { new SqlParameter("@Email", email) });
                    if (payloadObj != null && payloadObj != DBNull.Value)
                    {
                        pending = PendingRegistration.Deserialize(payloadObj.ToString());
                        if (pending != null) Session["PendingRegistration"] = pending;
                    }
                }

                string recipientName = pending != null ? pending.FullName : null;
                string payload       = pending != null ? pending.Serialize() : null;

                OtpRequestResult req = EmailOtpService.GenerateAndSendEmailOtp(
                    email,
                    "REGISTER",
                    Request.UserHostAddress,
                    recipientName,
                    payload);

                if (req.Success)
                {
                    ShowSuccess("A new 6-digit verification code has been dispatched to " + EmailOtpService.MaskEmail(email));
                    hfCooldownRemaining.Value = "60";
                }
                else
                {
                    ShowError(req.Message);
                    if (req.CooldownRemainingSeconds > 0)
                    {
                        hfCooldownRemaining.Value = req.CooldownRemainingSeconds.ToString();
                    }
                }
            }
        }

        private void RedirectToDashboard(string role, string returnUrl = null)
        {
            string target;
            if (EmailOtpService.IsSafeLocalReturnUrl(returnUrl))
            {
                target = returnUrl;
            }
            else
            {
                switch (role)
                {
                    case "Farmer":   target = "FarmerDashboard.aspx"; break;
                    case "Buyer":    target = "BuyerDashboard.aspx"; break;
                    case "Operator": target = "TractorRentals.aspx"; break;
                    default:         target = "Default.aspx"; break;
                }
            }

            btnConfirmOtp.Enabled = false;
            Response.AddHeader("REFRESH", "2;URL=" + target);
            ClientScript.RegisterStartupScript(this.GetType(), "krVerifyRedirect",
                "setTimeout(function(){ window.location.replace('" + System.Web.HttpUtility.JavaScriptStringEncode(target) + "'); }, 1500);",
                true);
        }

        private void ShowError(string msg)
        {
            lblVerifyMsg.Text = string.Format(
                "<div class='alert alert-danger d-flex align-items-center mb-3 p-3 rounded-3 shadow-sm' role='alert'>" +
                "<i class='bi bi-exclamation-triangle-fill fs-5 me-2 flex-shrink-0'></i>" +
                "<div>{0}</div></div>",
                msg);
        }

        private void ShowSuccess(string msg)
        {
            lblVerifyMsg.Text = string.Format(
                "<div class='alert alert-success d-flex align-items-center mb-3 p-3 rounded-3 shadow-sm' role='alert' style='background-color: #ecfdf5; border-color: #10b981; color: #065f46;'>" +
                "<i class='bi bi-check-circle-fill fs-5 me-2 flex-shrink-0 text-success'></i>" +
                "<div>{0}</div></div>",
                msg);
        }
    }
}
