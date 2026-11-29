<%@ Page Title="Choose Workspace" Language="C#" MasterPageFile="~/Site.Master" AutoEventWireup="true" CodeFile="SelectRole.aspx.cs" Inherits="KhedutRise.SelectRole" %>

<asp:Content ID="Content1" ContentPlaceHolderID="MainContent" runat="server">
    <!-- Role Selection Screen -->
    <div class="kr-page-container py-5">
        <% if (Request.QueryString["msg"] == "register_required") { %>
        <div class="alert alert-warning alert-dismissible fade show text-center border-0 shadow-sm mb-4 mx-auto" role="alert" style="max-width: 900px; background-color: #fffbeb; color: #92400e; border-left: 5px solid #f59e0b !important;">
            <i class="bi bi-person-check-fill me-2 fs-5"></i>
            <strong>Account Required:</strong> Please select your role below to register, or <a href="<%= GetLoginUrl() %>" class="fw-bold text-dark text-decoration-underline">Sign In to your existing account</a> to proceed.
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
        <% } %>

        <div class="text-center mb-5">
            <h2 class="fw-bold mb-2 text-dark" style="font-size: 2.2rem;"><span data-en="How would you like to use" data-gu="તમે કઈ રીતે ઉપયોગ કરવા માંગો છો">How would you like to use</span> <span class="brand-khedut">Khedut</span><span class="brand-rise">Rise</span>?</h2>
            <p class="text-secondary" style="font-size: 1.05rem;"><span data-en="Choose your customized workspace configuration to proceed onboarding." data-gu="નોંધણી આગળ વધારવા તમારી ભૂમિકા પસંદ કરો.">Choose your customized workspace configuration to proceed onboarding.</span></p>
        </div>

        <div class="row g-4 justify-content-center">
            <!-- 1. FARMER ROLE CARD -->
            <div class="col-lg-4 col-md-6">
                <div class="card h-100 p-4 border rounded-3 shadow-none d-flex flex-column" style="border-color: #e2e8f0 !important; background: #ffffff;">
                    <img src="Images/hero_farmer.jpg" class="rounded-3 mb-4 object-fit-cover shadow-sm" height="190" alt="Farmer" />
                    <h4 class="fw-bold mb-3" style="color: #0b6028; font-size: 1.35rem; letter-spacing: 0.5px;">FARMER</h4>
                    <p class="text-secondary mb-4" style="font-size: 0.95rem; line-height: 1.5;">Manage your farm, sell your produce and, access agricultural markets and services.</p>
                    <ul class="list-unstyled mb-5" style="font-size: 0.95rem; line-height: 1.9;">
                        <li class="fw-bold text-dark">• Farm Management & Soil Profiles</li>
                        <li class="fw-bold text-dark">• APMC Live Rates & Weather Alerts</li>
                        <li class="fw-bold text-dark">• Land Listings & Tractor Bookings</li>
                    </ul>
                    <div class="mt-auto">
                        <a href="<%= GetRoleRegisterUrl("RegisterFarmer.aspx") %>" class="btn w-100 py-2 fw-bold text-white shadow-sm" style="background-color: #0b6028; border-radius: 6px; font-size: 0.95rem;"><span data-en="Register as Farmer" data-gu="ખેડૂત તરીકે નોંધો">Register as Farmer</span></a>
                    </div>
                </div>
            </div>

            <!-- 2. BUYER ROLE CARD -->
            <div class="col-lg-4 col-md-6">
                <div class="card h-100 p-4 border rounded-3 shadow-none d-flex flex-column" style="border-color: #e2e8f0 !important; background: #ffffff;">
                    <img src="Images/groundnut_harvest.jpg" class="rounded-3 mb-4 object-fit-cover shadow-sm" height="190" alt="Buyer" />
                    <h4 class="fw-bold mb-3" style="color: #0b6028; font-size: 1.35rem; letter-spacing: 0.5px;">BUYER</h4>
                    <p class="text-secondary mb-4" style="font-size: 0.95rem; line-height: 1.5;">Discover and purchase agricultural products directly, from verified farmers.</p>
                    <ul class="list-unstyled mb-5" style="font-size: 0.95rem; line-height: 1.9;">
                        <li class="fw-bold text-dark">• Browse Cotton & Groundnut Catalogs</li>
                        <li class="fw-bold text-dark">• Secure Escrow Checkout System</li>
                        <li class="fw-bold text-dark">• Direct Farmers Chat Integration</li>
                    </ul>
                    <div class="mt-auto">
                        <a href="<%= GetRoleRegisterUrl("RegisterBuyer.aspx") %>" class="btn w-100 py-2 fw-bold text-white shadow-sm" style="background-color: #0b6028; border-radius: 6px; font-size: 0.95rem;"><span data-en="Register as Buyer" data-gu="ખરીદ તરીકે નોંધો">Register as Buyer</span></a>
                    </div>
                </div>
            </div>

            <!-- 3. OPERATOR ROLE CARD -->
            <div class="col-lg-4 col-md-6">
                <div class="card h-100 p-4 border rounded-3 shadow-none d-flex flex-column" style="border-color: #e2e8f0 !important; background: #ffffff;">
                    <img src="Images/massey_tractor.jpg" class="rounded-3 mb-4 object-fit-cover shadow-sm" height="190" alt="Operator" />
                    <h4 class="fw-bold mb-3" style="color: #ff0000; font-size: 1.35rem; letter-spacing: 0.5px;">OPERATOR</h4>
                    <p class="text-secondary mb-4" style="font-size: 0.95rem; line-height: 1.5;">Provide tractor & equipment services to local farmers.</p>
                    <ul class="list-unstyled mb-5" style="font-size: 0.95rem; line-height: 1.9;">
                        <li class="fw-bold text-dark">• Machinery Rent Listings Creation</li>
                        <li class="fw-bold text-dark">• Track Active Service Bookings</li>
                        <li class="fw-bold text-dark">• Verified Payouts & Earnings Log</li>
                    </ul>
                    <div class="mt-auto">
                        <a href="<%= GetRoleRegisterUrl("RegisterOperator.aspx") %>" class="btn w-100 py-2 fw-bold text-white shadow-sm" style="background-color: #ff0000; border-radius: 6px; font-size: 0.95rem;"><span data-en="Register as Operator" data-gu="ઓપરેટર તરીકે નોંધો">Register as Operator</span></a>
                    </div>
                </div>
            </div>
        </div>

        <div class="text-center mt-5 pt-3 border-top">
            <span class="text-muted">Already have a KhedutRise account? </span>
            <a href="<%= GetLoginUrl() %>" class="fw-bold text-decoration-none" style="color: #0b6028;">Sign In Here &rarr;</a>
        </div>
    </div>
</asp:Content>
