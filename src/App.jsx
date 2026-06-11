import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Toaster } from 'react-hot-toast';

import MainLayout from './Layouts/dashboard/MainLayout';
import { lazyLoad } from './utils/performanceUtils';

// ========== PUBLIC PAGES ==========
const LoginPage = lazyLoad(() => import('./pages/Login/LoginPage'));

// ========== STANDALONE FORMS ==========
const FIAgentForm = lazyLoad(() => import('./modules/Agent/FI/FIAgentForm'));
const PropertyValuationForm = lazyLoad(() => import('./modules/Agent/FI/PropertyValuationForm'));
const LegalOpinionForm = lazyLoad(() => import('./modules/Agent/FCU/LegalOpinionForm'));
const PDAgentForm = lazyLoad(() => import('./modules/Agent/PD/PDAgentForm'));
const FCUAgentForm = lazyLoad(() => import('./modules/Agent/FCU/FCUAgentForm'));

// ========== STANDALONE REPORTS ==========
const ValuationReportPage = lazyLoad(() => import('./modules/Agent/FI/ValuationReportPage'));
const LegalReportPage = lazyLoad(() => import('./modules/Agent/FI/LegalReportPage'));
const PDReportPage = lazyLoad(() => import('./modules/Agent/PD/PDReportPage'));

// ========== AGENTS (Unified) ==========
const AgentQueriesPage = lazyLoad(() => import('./modules/Agent/Queries/AgentQueriesPage'));
const AgentPayoutDetailsPage = lazyLoad(() => import('./modules/Agent/Payout/AgentPayoutDetailsPage'));
const UnifiedAgentTasksPage = lazyLoad(() => import('./modules/Common/UnifiedAgentTasksPage'));
const FIAgentViewDetails = lazyLoad(() => import('./modules/Agent/FI/FIAgentViewDetails'));
const FIAgentTasksPage = lazyLoad(() => import('./modules/Agent/FI/FIAgentTasksPage'));
const FIDashboard = lazyLoad(() => import('./modules/Agent/Dashboard/AgentDashboard'));

// ========== SPECIALIZED AGENT TASKS ==========
const FCUTasksPage = lazyLoad(() => import('./modules/Agent/FCU/FCUTasksPage'));
const PDTasksPage = lazyLoad(() => import('./modules/Agent/PD/PDTasksPage'));

// ========== AGENCY MANAGERS ==========
const AgencyManagerDashboard = lazyLoad(() => import('./modules/AgencyManager/Dashboard/AgencyManagerDashboard'));
const AgencyManagerCases = lazyLoad(() => import('./modules/AgencyManager/AllCases/AgencyManagerCases'));
const AgencyManagerPayout = lazyLoad(() => import('./modules/AgencyManager/Payout'));
const AgencyManagerPayoutDetails = lazyLoad(() => import('./modules/AgencyManager/Payout/CommissionViewDetails'));
const ManagerQCReview = lazyLoad(() => import('./modules/AgencyManager/AllCases/ManagerQCReview'));
const FIAgencyCaseDetails = lazyLoad(() => import('./modules/AgencyManager/AllCases/FI/FIAgencyCaseDetails'));
const FCUAgencyCaseDetails = lazyLoad(() => import('./modules/AgencyManager/AllCases/FCU/FCUAgencyCaseDetails'));
const PDAgencyCaseDetails = lazyLoad(() => import('./modules/AgencyManager/AllCases/PD/PDAgencyCaseDetails'));
const LegalAgencyCaseDetails = lazyLoad(() => import('./modules/AgencyManager/AllCases/Legal/LegalAgencyCaseDetails'));
const ValuationAgencyCaseDetails = lazyLoad(() => import('./modules/AgencyManager/AllCases/Valuation/ValuationAgencyCaseDetails'));

// ========== CREDIT MANAGER (Bank Manager) ==========
const CreditManagerDashboard = lazyLoad(() => import('./modules/CreditManager/Dashboard/CreditManagerDashboard.jsx'));
const CreditManagerCases = lazyLoad(() => import('./modules/CreditManager/Cases/CreditManagerCases.jsx'));
const CreditManagerAnalytics = lazyLoad(() => import('./modules/CreditManager/Analytics/CreditManagerAnalytics.jsx'));
const CreditManagerAllCases = lazyLoad(() => import('./modules/CreditManager/AllCases/CreditManagerAllCases.jsx'));
// const CreditManagerOnboarding = lazyLoad(() => import('./modules/CreditManager/Onboarding/CreditManagerOnboarding.jsx'));
// const CreditManagerPartnerDetails = lazyLoad(() => import('./modules/CreditManager/Onboarding/CreditManagerPartnerDetails.jsx'));
// const StaffOnboardingRecommendation = lazyLoad(() => import('./modules/CreditManager/Onboarding/StaffOnboardingRecommendation.jsx'));
// Users commented out per requirements
// const CreditManagerUsers = lazyLoad(() => import('./modules/CreditManager/Users/CreditManagerUsers.jsx'));
// const CreditManagerViewDetails = lazyLoad(() => import('./modules/CreditManager/Users/CreditManagerViewDetails.jsx'));
const CreditManagerQueries = lazyLoad(() => import('./modules/CreditManager/Queries/CreditManagerQueries.jsx'));
const CreditManagerQueryDetails = lazyLoad(() => import('./modules/CreditManager/Queries/CreditManagerQueryDetails.jsx'));
// Module-specific case detail pages
const FICaseDetails = lazyLoad(() => import('./modules/CreditManager/Cases/FI/FICaseDetails.jsx'));
const FCUCaseDetails = lazyLoad(() => import('./modules/CreditManager/Cases/FCU/FCUCaseDetails.jsx'));
const PDCaseDetails = lazyLoad(() => import('./modules/CreditManager/Cases/PD/PDCaseDetails.jsx'));
const LegalCaseDetails = lazyLoad(() => import('./modules/CreditManager/Cases/Legal/LegalCaseDetails.jsx'));
const ValuationCaseDetails = lazyLoad(() => import('./modules/CreditManager/Cases/Valuation/ValuationCaseDetails.jsx'));

// ========== BANK ADMIN (formerly COE) ==========
const BankAdminDashboard = lazyLoad(() => import('./modules/BankAdmin/Dashboard/BankAdminDashboard'));
const BankAdminCases = lazyLoad(() => import('./modules/BankAdmin/AllCases/BankAdminCases'));
const BankAdminAllCases = lazyLoad(() => import('./modules/BankAdmin/AllCases/BankAdminAllCases'));
const BankAdminCaseDetails = lazyLoad(() => import('./modules/BankAdmin/AllCases/BankAdminCaseDetails'));
const OnBoardPage = lazyLoad(() => import('./modules/BankAdmin/Onboarding/OnBoardPage'));
const UserAnalyticsPage = lazyLoad(() => import('./modules/Common/UserAnalyticsPage'));
const FormBuilderPage = lazyLoad(() => import('./modules/BankAdmin/FormBuilder/FormBuilderPage'));
const UserManagementPage = lazyLoad(() => import('./modules/BankAdmin/UserManagement/UserManagementPage'));
const IndividualOnboarding = lazyLoad(() => import('./modules/BankAdmin/Onboarding/IndividualOnboarding'));
const CompanyOnboarding = lazyLoad(() => import('./modules/BankAdmin/Onboarding/CompanyOnboarding'));
const BankAdminAgencyDetails = lazyLoad(() => import('./modules/BankAdmin/UserManagement/BankAdminAgencyDetails'));
const BankAdminUserDetails = lazyLoad(() => import('./modules/BankAdmin/UserManagement/BankAdminUserDetails'));
const FormBuilderEditor = lazyLoad(() => import('./modules/BankAdmin/FormBuilder/FormBuilderEditor'));
const FormPreview = lazyLoad(() => import('./modules/BankAdmin/FormBuilder/FormPreview'));

// ========== SUPER ADMIN / BANK ==========
const SuperAdminDashboard = lazyLoad(() => import('./modules/SuperAdmin/Dashboard'));
const BankCommission = lazyLoad(() => import('./modules/Bank/Commission'));
const CommissionViewDetails = lazyLoad(() => import('./modules/Bank/Commission/CommissionViewDetails'));
const FormList = lazyLoad(() => import('./modules/SuperAdmin/FormBuilder/FormList'));
const FormEditor = lazyLoad(() => import('./modules/SuperAdmin/FormBuilder/FormEditor'));
const FormPreviewSuperAdmin = lazyLoad(() => import('./modules/SuperAdmin/FormBuilder/FormPreview'));
const FormAssignment = lazyLoad(() => import('./modules/SuperAdmin/FormBuilder/FormAssignment'));
const FormVersioning = lazyLoad(() => import('./modules/SuperAdmin/FormBuilder/FormVersioning'));
const PayoutManagement = lazyLoad(() => import('./modules/SuperAdmin/PayoutManagement/PayoutManagement'));
const InvoiceGeneratorPage = lazyLoad(() => import('./modules/SuperAdmin/InvoiceGenerator/InvoiceGeneratorPage'));
const PayoutDetails = lazyLoad(() => import('./modules/SuperAdmin/PayoutManagement/PayoutDetails'));
const UserManagementSuperAdmin = lazyLoad(() => import('./modules/SuperAdmin/UserManagement/UserManagementPage'));
const UserManagementViewDetails = lazyLoad(() => import('./modules/SuperAdmin/UserManagement/UserManagementViewDetails'));
const MastersConfigurationPage  = lazyLoad(() => import('./modules/SuperAdmin/MastersConfiguration/MastersConfigurationPage'));
const TemplateMasterList         = lazyLoad(() => import('./modules/SuperAdmin/MastersConfiguration/TemplateMaster/TemplateMasterList'));
const TemplateMasterDetails      = lazyLoad(() => import('./modules/SuperAdmin/MastersConfiguration/TemplateMaster/TemplateMasterDetails'));
const BranchMasterList           = lazyLoad(() => import('./modules/SuperAdmin/MastersConfiguration/BranchMaster/BranchMasterList'));
const BranchMasterDetails        = lazyLoad(() => import('./modules/SuperAdmin/MastersConfiguration/BranchMaster/BranchMasterDetails'));
const QueryMasterList            = lazyLoad(() => import('./modules/SuperAdmin/MastersConfiguration/QueryMaster/QueryMasterList'));
const QueryMasterDetails         = lazyLoad(() => import('./modules/SuperAdmin/MastersConfiguration/QueryMaster/QueryMasterDetails'));
const CardCategoryMasterList     = lazyLoad(() => import('./modules/SuperAdmin/MastersConfiguration/CardCategoryMaster/CardCategoryMasterList'));
const CardCategoryMasterDetails  = lazyLoad(() => import('./modules/SuperAdmin/MastersConfiguration/CardCategoryMaster/CardCategoryMasterDetails'));
const RiskClassMasterList        = lazyLoad(() => import('./modules/SuperAdmin/MastersConfiguration/RiskClassMaster/RiskClassMasterList'));
const RiskClassMasterDetails     = lazyLoad(() => import('./modules/SuperAdmin/MastersConfiguration/RiskClassMaster/RiskClassMasterDetails'));
const AnalyticsDashboard = lazyLoad(() => import('./modules/SuperAdmin/Analytics/AnalyticsDashboard'));
// const TemplateMasterPage = lazyLoad(() => import('./modules/SuperAdmin/MastersConfiguration/TemplateMasterPage'));
const EmployeePage = lazyLoad(() => import('./modules/SuperAdmin/Employee/EmployeePage'));
const EmployeeDetails = lazyLoad(() => import('./modules/SuperAdmin/Employee/EmployeeDetails'));
const AddEmployee = lazyLoad(() => import('./modules/SuperAdmin/Employee/AddEmployee'));
const MasterAllCasesPage = lazyLoad(() => import('./modules/SuperAdmin/MasterCases/MasterAllCasesPage'));
const MasterCaseDetails = lazyLoad(() => import('./modules/SuperAdmin/MasterCases/MasterCaseDetails'));
const OnboardingListSuperAdmin = lazyLoad(() => import('./modules/SuperAdmin/Onboarding/OnboardingList'));
const OnboardingDetailsSuperAdmin = lazyLoad(() => import('./modules/SuperAdmin/Onboarding/OnboardingDetails'));
const NewOnboardingHub = lazyLoad(() => import('./modules/SuperAdmin/Onboarding/NewOnboardingHub'));
const InvoicePage = lazyLoad(() => import('./modules/SuperAdmin/Invoice/InvoicePage'));
const InvoiceDetails = lazyLoad(() => import('./modules/SuperAdmin/Invoice/InvoiceDetails'));

const theme = createTheme({
  palette: {
    primary: { main: '#0d4689' },
    secondary: { main: '#1976d2' },
  },
  typography: {
    fontFamily: '"Poppins", "Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiButton: {
      styleOverrides: { root: { textTransform: 'none' } },
    },
    MuiFormControl: {
      defaultProps: { variant: 'outlined' },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined' },
    },
    MuiSelect: {
      defaultProps: { variant: 'outlined' },
    },
  },
});

function getStorageItem(key) {
  if (typeof window !== 'undefined' && window.localStorage) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  return null;
}

function PrivateRoute({ children }) {
  const isAuthenticated = getStorageItem('isAuthenticated') === 'true';
  const userStr = getStorageItem('user');
  if (!isAuthenticated || !userStr) return <Navigate to="/login" replace />;
  try {
    const user = JSON.parse(userStr);
    if (!user.stakeholder || !user.roleKey) {
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('user');
      return <Navigate to="/login" replace />;
    }
  } catch {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('user');
    return <Navigate to="/login" replace />;
  }
  return children;
}

function RoleBasedRedirect() {
  const userStr = getStorageItem('user');
  if (!userStr) return <Navigate to="/login" replace />;
  let user;
  try { user = JSON.parse(userStr); } catch { return <Navigate to="/login" replace />; }
  const stakeholder = user.stakeholder;
  const role = user.roleKey;
  if (stakeholder === 'AGENT') return <Navigate to="/fi/dashboard" replace />;
  if (stakeholder === 'AGENCY_MANAGER') {
    if (role === 'FI_MANAGER') return <Navigate to="/fi/manager" replace />;
    if (role === 'FCU_MANAGER') return <Navigate to="/fcu/manager" replace />;
    if (role === 'PD_MANAGER') return <Navigate to="/pd/manager" replace />;
    return <Navigate to="/fi/manager" replace />;
  }
  if (stakeholder === 'BANK_MANAGER' || role === 'CREDIT_MANAGER') return <Navigate to="/credit-manager/dashboard" replace />;
  if (stakeholder === 'BANK_ADMIN' || role === 'COE') return <Navigate to="/bank-admin/dashboard" replace />;
  if (stakeholder === 'SUPER_ADMIN' || role === 'SUPER_ADMIN') return <Navigate to="/super-admin/dashboard" replace />;
  if (role === 'FI_AGENT' || role === 'FCU_AGENT' || role === 'PD_USER') return <Navigate to="/fi/dashboard" replace />;
  if (role === 'FI_MANAGER') return <Navigate to="/fi/manager" replace />;
  if (role === 'FCU_MANAGER') return <Navigate to="/fcu/manager" replace />;
  if (role === 'PD_MANAGER') return <Navigate to="/pd/manager" replace />;
  return <Navigate to="/fi/dashboard" replace />;
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Toaster position="top-right" />
      <BrowserRouter>
        <Routes>
          {/* ==================== PUBLIC ROUTES ==================== */}
          <Route path="/login" element={<LoginPage />} />

          {/* ==================== STANDALONE FORMS (No Layout) ==================== */}
          <Route path="/fi/form/:caseId" element={<PrivateRoute><FIAgentForm /></PrivateRoute>} />
          <Route path="/super-admin/employee/add" element={<PrivateRoute><AddEmployee /></PrivateRoute>} />
          <Route path="/super-admin/new-onboarding" element={<PrivateRoute><NewOnboardingHub /></PrivateRoute>} />
          {/* <Route path="/credit-manager/staff-onboarding-recommendation" element={<PrivateRoute><StaffOnboardingRecommendation /></PrivateRoute>} /> */}
          <Route path="/super-admin/invoice-generator" element={<PrivateRoute><InvoiceGeneratorPage /></PrivateRoute>} />
          <Route path="/fi/valuation-form/:caseId" element={<PrivateRoute><PropertyValuationForm /></PrivateRoute>} />
          <Route path="/fi/legal-form/:caseId" element={<PrivateRoute><LegalOpinionForm /></PrivateRoute>} />
          <Route path="/fi/pd-form/:caseId" element={<PrivateRoute><PDAgentForm /></PrivateRoute>} />
          <Route path="/fi/fcu-form/:caseId" element={<PrivateRoute><FCUAgentForm /></PrivateRoute>} />
          <Route path="/fcu/form/:caseId" element={<PrivateRoute><FCUAgentForm /></PrivateRoute>} />
          <Route path="/pd/form/:caseId" element={<PrivateRoute><PDAgentForm /></PrivateRoute>} />

          {/* ==================== STANDALONE REPORTS ==================== */}
          <Route path="/fi/valuation-report/:caseId" element={<PrivateRoute><ValuationReportPage /></PrivateRoute>} />
          <Route path="/fi/legal-report/:caseId" element={<PrivateRoute><LegalReportPage /></PrivateRoute>} />
          <Route path="/pd/report/:caseId" element={<PrivateRoute><PDReportPage /></PrivateRoute>} />

          {/* ==================== BANK ADMIN ONBOARDING FORMS ==================== */}
          <Route path="/bank-admin/onboard/individual" element={<PrivateRoute><IndividualOnboarding /></PrivateRoute>} />
          <Route path="/bank-admin/onboard/company" element={<PrivateRoute><CompanyOnboarding /></PrivateRoute>} />

          {/* ==================== PRIVATE ROUTES (With Layout) ==================== */}
          <Route path="/" element={<PrivateRoute><MainLayout /></PrivateRoute>}>
            <Route index element={<RoleBasedRedirect />} />

            {/* FI AGENT */}
            <Route path="fi/dashboard" element={<FIDashboard />} />
            <Route path="fi/tasks" element={<FIAgentTasksPage />} />
            <Route path="fi/tasks/:caseId" element={<FIAgentViewDetails />} />
            <Route path="fcu/tasks" element={<FCUTasksPage />} />
            <Route path="pd/tasks" element={<PDTasksPage />} />

            {/* UNIFIED AGENT PAGES */}
            <Route path="agent/queries" element={<AgentQueriesPage />} />
            <Route path="agent/payout" element={<AgentPayoutDetailsPage />} />
            <Route path="agent/tasks" element={<Navigate to="/fi/tasks" replace />} />
            <Route path="agent/tasks/:caseId" element={<Navigate to="/fi/tasks" replace />} />

            {/* FI MANAGER */}
            <Route path="fi/manager" element={<AgencyManagerDashboard />} />
            <Route path="fi/manager/all-cases" element={<AgencyManagerCases />} />
            <Route path="fi/manager/cases/:caseId" element={<FIAgencyCaseDetails />} />
            <Route path="fi/manager/payout" element={<AgencyManagerPayout />} />
            <Route path="fi/manager/payout/:id" element={<AgencyManagerPayoutDetails />} />
            <Route path="fi/manager/review/:caseId" element={<ManagerQCReview />} />

            {/* FCU MANAGER */}
            <Route path="fcu/manager" element={<AgencyManagerDashboard />} />
            <Route path="fcu/manager/all-cases" element={<AgencyManagerCases />} />
            <Route path="fcu/manager/cases/:caseId" element={<FCUAgencyCaseDetails />} />
            <Route path="fcu/manager/payout" element={<AgencyManagerPayout />} />
            <Route path="fcu/manager/payout/:id" element={<AgencyManagerPayoutDetails />} />
            <Route path="fcu/manager/review/:caseId" element={<ManagerQCReview />} />

            {/* PD MANAGER */}
            <Route path="pd/manager" element={<AgencyManagerDashboard />} />
            <Route path="pd/manager/all-cases" element={<AgencyManagerCases />} />
            <Route path="pd/manager/cases/:caseId" element={<PDAgencyCaseDetails />} />

            {/* LEGAL MANAGER */}
            <Route path="legal/manager" element={<AgencyManagerDashboard />} />
            <Route path="legal/manager/all-cases" element={<AgencyManagerCases />} />
            <Route path="legal/manager/cases/:caseId" element={<LegalAgencyCaseDetails />} />
            <Route path="legal/manager/payout" element={<AgencyManagerPayout />} />
            <Route path="legal/manager/payout/:id" element={<AgencyManagerPayoutDetails />} />
            <Route path="legal/manager/review/:caseId" element={<ManagerQCReview />} />

            {/* VALUATION MANAGER */}
            <Route path="valuation/manager" element={<AgencyManagerDashboard />} />
            <Route path="valuation/manager/all-cases" element={<AgencyManagerCases />} />
            <Route path="valuation/manager/cases/:caseId" element={<ValuationAgencyCaseDetails />} />
            <Route path="valuation/manager/payout" element={<AgencyManagerPayout />} />
            <Route path="valuation/manager/payout/:id" element={<AgencyManagerPayoutDetails />} />
            <Route path="valuation/manager/review/:caseId" element={<ManagerQCReview />} />
            <Route path="pd/manager/payout" element={<AgencyManagerPayout />} />
            <Route path="pd/manager/payout/:id" element={<AgencyManagerPayoutDetails />} />
            <Route path="pd/manager/review/:caseId" element={<ManagerQCReview />} />

            {/* CREDIT MANAGER */}
            <Route path="credit-manager/dashboard" element={<CreditManagerDashboard />} />
            <Route path="credit-manager/cases" element={<CreditManagerCases />} />
            {/* Module-specific detail routes (must come before the catch-all :caseId) */}
            <Route path="credit-manager/cases/fi/:id" element={<FICaseDetails />} />
            <Route path="credit-manager/cases/fcu/:id" element={<FCUCaseDetails />} />
            <Route path="credit-manager/cases/pd/:id" element={<PDCaseDetails />} />
            <Route path="credit-manager/cases/legal/:id" element={<LegalCaseDetails />} />
            <Route path="credit-manager/cases/valuation/:id" element={<ValuationCaseDetails />} />
            <Route path="credit-manager/analytics" element={<CreditManagerAnalytics />} />
            <Route path="credit-manager/all-cases" element={<Navigate to="/credit-manager/cases" replace />} />
            {/* <Route path="credit-manager/onboard" element={<CreditManagerOnboarding />} /> */}
            {/* <Route path="credit-manager/onboard/:partnerId" element={<CreditManagerPartnerDetails />} /> */}
            {/* Users routes commented out per requirements */}
            {/* <Route path="credit-manager/users" element={<CreditManagerUsers />} /> */}
            {/* <Route path="credit-manager/users/:userId" element={<CreditManagerViewDetails />} /> */}
            <Route path="credit-manager/queries" element={<CreditManagerQueries />} />
            <Route path="credit-manager/queries/:queryId" element={<CreditManagerQueryDetails />} />

            {/* BANK ADMIN */}
            <Route path="bank-admin/dashboard" element={<BankAdminDashboard />} />
            <Route path="bank-admin/cases/:caseId" element={<BankAdminCases />} />
            <Route path="bank-admin/all-cases" element={<BankAdminAllCases />} />
            <Route path="bank-admin/case-details/:caseId" element={<BankAdminCaseDetails />} />
            <Route path="bank-admin/onboard" element={<OnBoardPage />} />
            <Route path="bank-admin/onboard/:agencyId" element={<BankAdminAgencyDetails />} />
            <Route path="bank-admin/analytics" element={<UserAnalyticsPage />} />
            <Route path="bank-admin/form-builder" element={<FormBuilderPage />} />
            <Route path="bank-admin/form-builder/editor/:formId" element={<FormBuilderEditor />} />
            <Route path="bank-admin/form-builder/preview/:formId" element={<FormPreview />} />
            <Route path="bank-admin/user-management" element={<UserManagementPage />} />
            <Route path="bank-admin/user-management/:userId" element={<BankAdminUserDetails />} />

            {/* SUPER ADMIN */}
            <Route path="super-admin/dashboard" element={<SuperAdminDashboard />} />
            <Route path="super-admin/analytics" element={<AnalyticsDashboard />} />
            <Route path="super-admin/payout-management" element={<PayoutManagement />} />
            <Route path="super-admin/invoice-generator" element={<InvoiceGeneratorPage />} />
            <Route path="super-admin/payout/:id" element={<PayoutDetails />} />
            <Route path="super-admin/users" element={<UserManagementSuperAdmin />} />
            <Route path="super-admin/users/:id" element={<UserManagementViewDetails />} />
            <Route path="super-admin/user-management" element={<UserManagementSuperAdmin />} />
            {/* <Route path="super-admin/masters" element={<TemplateMasterPage />} /> */}
            <Route path="super-admin/masters-configuration" element={<MastersConfigurationPage />} />
            <Route path="super-admin/masters-configuration/template-master" element={<TemplateMasterList />} />
            <Route path="super-admin/masters-configuration/template-master/view" element={<TemplateMasterDetails />} />
            <Route path="super-admin/masters-configuration/branch-master" element={<BranchMasterList />} />
            <Route path="super-admin/masters-configuration/branch-master/view" element={<BranchMasterDetails />} />
            <Route path="super-admin/masters-configuration/query-master" element={<QueryMasterList />} />
            <Route path="super-admin/masters-configuration/query-master/view" element={<QueryMasterDetails />} />
            <Route path="super-admin/masters-configuration/card-category-master" element={<CardCategoryMasterList />} />
            <Route path="super-admin/masters-configuration/card-category-master/view" element={<CardCategoryMasterDetails />} />
            <Route path="super-admin/masters-configuration/risk-class-master" element={<RiskClassMasterList />} />
            <Route path="super-admin/masters-configuration/risk-class-master/view" element={<RiskClassMasterDetails />} />
            <Route path="super-admin/employee" element={<EmployeePage />} />
            <Route path="super-admin/employee/:id" element={<EmployeeDetails />} />
            <Route path="super-admin/invoice" element={<InvoicePage />} />
            <Route path="super-admin/invoice/:id" element={<InvoiceDetails />} />
            <Route path="super-admin/master-cases" element={<MasterAllCasesPage />} />
            <Route path="super-admin/master-cases/:id" element={<MasterCaseDetails />} />
            <Route path="super-admin/onboarding" element={<OnboardingListSuperAdmin />} />
            <Route path="super-admin/onboarding/:id" element={<OnboardingDetailsSuperAdmin />} />
            <Route path="super-admin/form-builder" element={<FormList />} />
            <Route path="super-admin/form-builder/editor/:id" element={<FormEditor />} />
            <Route path="super-admin/form-builder/preview/:id" element={<FormPreviewSuperAdmin />} />
            <Route path="super-admin/form-builder/assign/:id" element={<FormAssignment />} />
            <Route path="super-admin/form-builder/versions/:id" element={<FormVersioning />} />

            {/* BANK / COMMISSION */}
            <Route path="bank/dashboard" element={<Navigate to="/super-admin/dashboard" replace />} />
            <Route path="bank/commission" element={<BankCommission />} />
            <Route path="bank/commission/:id" element={<CommissionViewDetails />} />
          </Route>

          {/* ==================== 404 REDIRECT ==================== */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
