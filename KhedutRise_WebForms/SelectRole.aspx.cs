using System;

namespace KhedutRise
{
    // Role selection logic that establishes role workflow
    public partial class SelectRole : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            // Allow immediate role activation for rapid demonstration and workflow switching
            string role = Request.QueryString["role"];
            string returnUrl = Request.QueryString["returnUrl"];
            string retSuffix = EmailOtpService.IsSafeLocalReturnUrl(returnUrl)
                ? "?returnUrl=" + Server.UrlEncode(returnUrl)
                : "";

            if (!string.IsNullOrEmpty(role))
            {
                if (role == "Farmer")
                {
                    Response.Redirect("RegisterFarmer.aspx" + retSuffix);
                }
                else if (role == "Buyer")
                {
                    Response.Redirect("RegisterBuyer.aspx" + retSuffix);
                }
                else if (role == "Operator")
                {
                    Response.Redirect("RegisterOperator.aspx" + retSuffix);
                }
                else if (role == "Admin")
                {
                    Response.Redirect("AdminLogin.aspx");
                }
            }
        }

        protected string GetRoleRegisterUrl(string page)
        {
            string returnUrl = Request.QueryString["returnUrl"];
            if (EmailOtpService.IsSafeLocalReturnUrl(returnUrl))
            {
                return page + "?returnUrl=" + Server.UrlEncode(returnUrl);
            }
            return page;
        }

        protected string GetLoginUrl()
        {
            string returnUrl = Request.QueryString["returnUrl"];
            if (EmailOtpService.IsSafeLocalReturnUrl(returnUrl))
            {
                return "Login.aspx?returnUrl=" + Server.UrlEncode(returnUrl);
            }
            return "Login.aspx";
        }
    }
}
