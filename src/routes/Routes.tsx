import NotFound from "../pages/NotFound";
import SampleBorrowing from "../pages/TestDetermination/SampleBorrowing";
import MaterialSchedule from "../pages/TestDetermination/MaterialSchedule/MaterialSchedule";
import SampleShedule from "../pages/TestDetermination/SampleShedule/SampleShedule";
import LimitedRelease from "../pages/TestDetermination/LimitedRelease/LimitedRelease";
import Productivity from "../pages/Intergration/TestCondition/ProductivityPreview/Productivity";
import ReportIntergration from "../pages/Intergration/TestCondition/ReportIntergration/ReportIntergration";
import TestAssignment from "../pages/Intergration/TestCondition/TestAssignment/TestAssignment";
import MachineCapacitySetting from "../pages/SystemSetting/MachineCapacitySetting";
import General from "../pages/Intergration/TestingProceduce/General/General";
import SpecimenDemandSetting from "../pages/SystemSetting/SpecimenDemandSetting";
import TesterDistribution from "../pages/SystemSetting/TesterDistribution";
import UserManagement from "../pages/SystemSetting/UserManagement";
import SampleTestSummary from "../pages/SampleTestSummary/SampleTestSummary";
import SampleBorrowingReturn from "../pages/TestDetermination/SampleBorrowingReturn";

import FootwearStandard from "../pages/TestInformation/FootwearStandard";
import NationalMetrologyAccrediation from "../pages/TestInformation/NationalMetrologyAccrediation";
import AlignmentWithCustomer from "../pages/TestInformation/AlignmentWithCustomer";
import AnalystTestingMethod from "../pages/TestInformation/AnalystTestingMethod";
import AnnouncementFromCustomer from "../pages/TestInformation/AnnouncementFromCustomer";

import MailSetting from "../pages/SystemSetting/MailSetting";

export const routeItem = [
  // TEST DETERMINATION
  {
    path: "/test-booking/finished-good",
    element: <SampleShedule />,
  },
  {
    path: "/test-booking/material",
    element: <MaterialSchedule />,
  },
  {
    path: "/test-booking/limited-release",
    element: <LimitedRelease />,
  },
  {
    path: "/sample-borrowing/register",
    element: <SampleBorrowing />,
  },
  {
    path: "/sample-borrowing/return",
    element: <SampleBorrowingReturn />,
  },
  // TEST DETERMINATION
  // TEST CONDITION
  {
    path: "/test-condition/test-assignment",
    element: <TestAssignment />,
  },
  {
    path: "/test-condition/productivity-review",
    element: <Productivity />,
  },
  {
    path: "/test-condition/report-intergations",
    element: <ReportIntergration />,
  },
  // TEST CONDITION
  // TESTING PROCEDUCE
  {
    path: "/testing-proceduce/general",
    element: <General />,
  },
  // TESTING PROCEDUCE
  // TEST INFORMATION
  {
    path: "/lab-information/footwear-standard",
    element: <FootwearStandard />,
  },
  {
    path: "/lab-information/national-metrology-accreditation",
    element: <NationalMetrologyAccrediation />,
  },
  {
    path: "/lab-information/analyst-test-method",
    element: <AnalystTestingMethod />,
  },
  {
    path: "/lab-information/alignment-with-customer",
    element: <AlignmentWithCustomer />,
  },
  {
    path: "/lab-information/announcement-from-customer",
    element: <AnnouncementFromCustomer />,
  },
  // TEST INFORMATION
  // USER MANAGEMENT
  {
    path: "/user-mgmt",
    element: <UserManagement />,
  },
  {
    path: "/specimen-demand-setting",
    element: <SpecimenDemandSetting />,
  },
  {
    path: "/tester-distribution",
    element: <TesterDistribution />,
  },
  {
    path: "/machine-capacity-setting",
    element: <MachineCapacitySetting />,
  },
  {
    path: "/mail-setting",
    element: <MailSetting />,
  },
  // USER MANAGEMENT
  // SAMPLE TEST SUMMARY
  {
    path: "/sample-test-summary",
    element: <SampleTestSummary />,
  },
  // SAMPLE TEST SUMMARY
  {
    path: "*",
    element: <NotFound />,
  },
];
