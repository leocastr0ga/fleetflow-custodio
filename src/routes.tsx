import { Navigate, type RouteObject } from 'react-router'
import { AppShell, AuthLayout } from './components/shell/AppShell'
import { OverviewPage } from './pages/overview/OverviewPage'
import { ShipmentsPage } from './pages/operations/ShipmentsPage'
import { ShipmentDetailPage } from './pages/operations/ShipmentDetailPage'
import { NewShipmentPage } from './pages/operations/NewShipmentPage'
import { DispatchPage } from './pages/operations/DispatchPage'
import { TrackingPage } from './pages/operations/TrackingPage'
import { RoutePage } from './pages/operations/RoutePage'
import { ExceptionsPage } from './pages/operations/ExceptionsPage'
import { ExceptionDetailPage } from './pages/operations/ExceptionDetailPage'
import { DriversPage } from './pages/network/DriversPage'
import { DriverDetailPage } from './pages/network/DriverDetailPage'
import { NewDriverPage } from './pages/network/NewDriverPage'
import { VehiclesPage } from './pages/network/VehiclesPage'
import { VehicleDetailPage } from './pages/network/VehicleDetailPage'
import { NewVehiclePage } from './pages/network/NewVehiclePage'
import { CustomersPage } from './pages/network/CustomersPage'
import { CustomerDetailPage } from './pages/network/CustomerDetailPage'
import { NewCustomerPage } from './pages/network/NewCustomerPage'
import { CommunicationPage } from './pages/network/CommunicationPage'
import { CommunicationThreadPage } from './pages/network/CommunicationThreadPage'
import { AgentsPage } from './pages/intelligence/AgentsPage'
import { DispatchAgentPage } from './pages/intelligence/DispatchAgentPage'
import { ActivityLogPage } from './pages/intelligence/ActivityLogPage'
import { AnalyticsPage } from './pages/intelligence/AnalyticsPage'
import { DocumentsPage } from './pages/intelligence/DocumentsPage'
import { OrganizationPage } from './pages/settings/OrganizationPage'
import { TeamPage } from './pages/settings/TeamPage'
import { NotificationsPage } from './pages/settings/NotificationsPage'
import { IntegrationsPage } from './pages/settings/IntegrationsPage'
import { AiPage } from './pages/settings/AiPage'
import { BillingPage } from './pages/settings/BillingPage'
import { SecurityPage } from './pages/settings/SecurityPage'
import { AuditPage } from './pages/settings/AuditPage'
import { MorePage } from './pages/system/MorePage'
import { ScreensPage } from './pages/system/ScreensPage'
import { KitPage } from './pages/system/KitPage'
import { NotFoundPage } from './pages/system/NotFoundPage'
import { SignInPage } from './pages/auth/SignInPage'
import { VerifyPage } from './pages/auth/VerifyPage'
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage'
import { CheckEmailPage } from './pages/auth/CheckEmailPage'
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage'
import { AcceptInvitePage } from './pages/auth/AcceptInvitePage'

/** Every route in STRUCTURE.md §1. Each path points at its own page file. */
export const routes: RouteObject[] = [
  {
    element: <AppShell />,
    children: [
      { index: true, element: <OverviewPage /> },
      { path: 'shipments', element: <ShipmentsPage /> },
      { path: 'shipments/new', element: <NewShipmentPage /> },
      { path: 'shipments/:id', element: <ShipmentDetailPage /> },
      { path: 'dispatch', element: <DispatchPage /> },
      { path: 'tracking', element: <TrackingPage /> },
      { path: 'routes/:id', element: <RoutePage /> },
      { path: 'exceptions', element: <ExceptionsPage /> },
      { path: 'exceptions/:id', element: <ExceptionDetailPage /> },
      { path: 'drivers', element: <DriversPage /> },
      { path: 'drivers/new', element: <NewDriverPage /> },
      { path: 'drivers/:id', element: <DriverDetailPage /> },
      { path: 'vehicles', element: <VehiclesPage /> },
      { path: 'vehicles/new', element: <NewVehiclePage /> },
      { path: 'vehicles/:id', element: <VehicleDetailPage /> },
      { path: 'customers', element: <CustomersPage /> },
      { path: 'customers/new', element: <NewCustomerPage /> },
      { path: 'customers/:id', element: <CustomerDetailPage /> },
      { path: 'communication', element: <CommunicationPage /> },
      { path: 'communication/:id', element: <CommunicationThreadPage /> },
      { path: 'agents', element: <AgentsPage /> },
      { path: 'agents/dispatch', element: <DispatchAgentPage /> },
      { path: 'agents/activity', element: <ActivityLogPage /> },
      { path: 'analytics', element: <AnalyticsPage /> },
      { path: 'documents', element: <DocumentsPage /> },
      {
        path: 'settings',
        children: [
          { index: true, element: <Navigate to="organization" replace /> },
          { path: 'organization', element: <OrganizationPage /> },
          { path: 'team', element: <TeamPage /> },
          { path: 'notifications', element: <NotificationsPage /> },
          { path: 'integrations', element: <IntegrationsPage /> },
          { path: 'ai', element: <AiPage /> },
          { path: 'billing', element: <BillingPage /> },
          { path: 'security', element: <SecurityPage /> },
          { path: 'audit', element: <AuditPage /> },
        ],
      },
      { path: 'more', element: <MorePage /> },
      { path: 'screens', element: <ScreensPage /> },
      { path: 'kit', element: <KitPage /> },
      { path: 'kit/:section', element: <KitPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: 'login', element: <SignInPage /> },
      { path: 'login/verify', element: <VerifyPage /> },
      { path: 'forgot-password', element: <ForgotPasswordPage /> },
      { path: 'forgot-password/sent', element: <CheckEmailPage /> },
      { path: 'reset-password', element: <ResetPasswordPage /> },
      { path: 'invite', element: <AcceptInvitePage /> },
    ],
  },
]
