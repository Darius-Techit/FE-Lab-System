import { ISidebar } from "../props/components/Sidebar";

import { BsFillJournalBookmarkFill } from "react-icons/bs";
import { LuBook } from "react-icons/lu";
import { FaCircle } from "react-icons/fa";
import { GiSewingMachine } from "react-icons/gi";
import { LuNotebookPen } from "react-icons/lu";
import { RiBookletLine } from "react-icons/ri";
import { FaUsersCog } from "react-icons/fa";
import { LuNotebookText } from "react-icons/lu";
import { MdOutlineFactory } from "react-icons/md";
import { IoIosSettings } from "react-icons/io";
import { MdOutlineSummarize } from "react-icons/md";
import { MdMailOutline } from "react-icons/md";

export const SIDEBAR: ISidebar[] = [
  {
    name: "TEST DETERMINATION",
    checkPermission: false,
    moduleChild: [
      {
        label: "Test Booking",
        state: "test-booking",
        icon: <BsFillJournalBookmarkFill size={18} />,
        subItems: [
          {
            label: "Finished Good",
            state: "finished-good",
            icon: <FaCircle size={6} />,
            isReload: true,
            path: "/lab-system/test-booking/finished-good",
            checkPermission: false,
          },
          {
            label: "Material",
            state: "material",
            icon: <FaCircle size={6} />,
            isReload: true,
            path: "/lab-system/test-booking/material",
            checkPermission: false,
          },
          {
            label: "Limited Release",
            state: "limited-release",
            icon: <FaCircle size={6} />,
            isReload: true,
            path: "/lab-system/test-booking/limited-release",
            checkPermission: false,
          },
        ],
      },
      {
        label: "Sample Borrowing",
        state: "sample-borrowing",
        icon: <LuBook size={18} />,
        subItems: [
          {
            label: "Register",
            state: "register",
            icon: <FaCircle size={6} />,
            isReload: true,
            path: "/lab-system/sample-borrowing/register",
            checkPermission: false,
          },
          {
            label: "Return (Take back Sample)",
            state: "return",
            icon: <FaCircle size={6} />,
            isReload: true,
            path: "/lab-system/sample-borrowing/return",
            checkPermission: false,
          },
        ],
      },
    ],
  },
  {
    name: "INTERGRATION",
    checkPermission: false,
    moduleChild: [
      {
        label: "Test Condition",
        state: "test-condition",
        icon: <GiSewingMachine size={18} />,
        subItems: [
          {
            label: "Test Assignment",
            state: "test-assignment",
            icon: <FaCircle size={6} />,
            isReload: true,
            path: "/lab-system/test-condition/test-assignment",
            checkPermission: false,
          },
          {
            label: "Productivity Review",
            state: "productivity-review",
            icon: <FaCircle size={6} />,
            isReload: true,
            path: "/lab-system/test-condition/productivity-review",
            checkPermission: false,
          },
          {
            label: "Report Intergation",
            state: "report-intergation",
            icon: <FaCircle size={6} />,
            isReload: true,
            path: "/lab-system/test-condition/report-intergations",
            checkPermission: false,
          },
        ],
      },
      {
        label: "Testing Analysis",
        state: "testing-analysis",
        icon: <LuNotebookPen size={18} />,
        subItems: [
          {
            label: "Material",
            state: "material",
            icon: <FaCircle size={6} />,
            isReload: true,
            path: "/lab-system/testing-analysis/material",
            checkPermission: false,
          },
          {
            label: "FGT / CT-09 / CMA",
            state: "fgt-ct-09-cma",
            icon: <FaCircle size={6} />,
            isReload: true,
            path: "/lab-system/testing-analysis/fgt-ct-09-cma",
            checkPermission: false,
          },
          {
            label: "Limited Release",
            state: "limited-release",
            icon: <FaCircle size={6} />,
            isReload: true,
            path: "/lab-system/testing-analysis/limited-release",
            checkPermission: false,
          },
        ],
      },
      {
        label: "Testing Proceduce",
        state: "testing-proceduce",
        icon: <RiBookletLine size={18} />,
        subItems: [
          {
            label: "General",
            state: "general",
            icon: <FaCircle size={6} />,
            isReload: true,
            path: "/lab-system/testing-proceduce/general",
            checkPermission: false,
          },
          {
            label: "Material",
            state: "material",
            icon: <FaCircle size={6} />,
            isReload: true,
            path: "/lab-system/testing-proceduce/material",
            checkPermission: false,
          },
          {
            label: "Component",
            state: "component",
            icon: <FaCircle size={6} />,
            isReload: true,
            path: "/lab-system/testing-proceduce/component",
            checkPermission: false,
          },
          {
            label: "Finished Good",
            state: "finished-good",
            icon: <FaCircle size={6} />,
            isReload: true,
            path: "/lab-system/testing-proceduce/finished-good",
            checkPermission: false,
          },
        ],
      },
      {
        label: "Sample Test Summary",
        state: "sample-test-summary",
        icon: <MdOutlineSummarize size={20} />,
        isReload: true,
        path: "/lab-system/sample-test-summary",
        checkPermission: false,
      },
    ],
  },
  {
    name: "TEST INFORMATION",
    checkPermission: false,
    moduleChild: [
      {
        label: "Lab Information",
        state: "lab-information",
        icon: <GiSewingMachine size={18} />,
        subItems: [
          {
            label: "Footwear Standard",
            state: "footwear-standard",
            icon: <FaCircle size={6} />,
            isReload: true,
            path: "/lab-system/lab-information/footwear-standard",
            checkPermission: false,
          },
          {
            label: "National Metrology Accreditation",
            state: "national-metrology-accreditation",
            icon: <FaCircle size={6} />,
            isReload: true,
            path: "/lab-system/lab-information/national-metrology-accreditation",
            checkPermission: false,
          },
          {
            label: "Analyst Testing Method",
            state: "analyst-test-method",
            icon: <FaCircle size={6} />,
            isReload: true,
            path: "/lab-system/lab-information/analyst-test-method",
            checkPermission: false,
          },
          {
            label: "Alginment with Customer",
            state: "alignment-with-customer",
            icon: <FaCircle size={6} />,
            isReload: true,
            path: "/lab-system/lab-information/alignment-with-customer",
            checkPermission: false,
          },
          {
            label: "Announcement From Customer",
            state: "announcement-from-customer",
            icon: <FaCircle size={6} />,
            isReload: true,
            path: "/lab-system/lab-information/announcement-from-customer",
            checkPermission: false,
          },
        ],
      },
    ],
  },
  {
    name: "SYSTEM SETTING",
    checkPermission: true,
    permission: [
      {
        permissionID: "b4a47ba3-46da-4636-92c5-b8c746a0374e",
        name: "Administrator",
      },
      // {
      //   permissionID: "64d8c87a-98c2-4b6e-b01b-e964cdd9aec9",
      //   name: "Supervisor",
      // },
    ],
    moduleChild: [
      {
        label: "User Management",
        state: "user-mgmt",
        icon: <FaUsersCog size={20} />,
        isReload: true,
        path: "/lab-system/user-mgmt",
        checkPermission: true,
        permission: [
          {
            permissionID: "b4a47ba3-46da-4636-92c5-b8c746a0374e",
            name: "Administrator",
          },
          // {
          //   permissionID: "64d8c87a-98c2-4b6e-b01b-e964cdd9aec9",
          //   name: "Supervisor",
          // },
        ],
      },
      {
        label: "Specimen Demand Setting",
        state: "specimen-demand-setting",
        icon: <LuNotebookText size={20} />,
        isReload: true,
        path: "/lab-system/specimen-demand-setting",
        checkPermission: true,
        permission: [
          {
            permissionID: "b4a47ba3-46da-4636-92c5-b8c746a0374e",
            name: "Administrator",
          },
          // {
          //   permissionID: "64d8c87a-98c2-4b6e-b01b-e964cdd9aec9",
          //   name: "Supervisor",
          // },
        ],
      },
      {
        label: "Tester Distribution",
        state: "tester-distribution",
        icon: <MdOutlineFactory size={20} />,
        isReload: true,
        path: "/lab-system/tester-distribution",
        checkPermission: true,
        permission: [
          {
            permissionID: "b4a47ba3-46da-4636-92c5-b8c746a0374e",
            name: "Administrator",
          },
          // {
          //   permissionID: "64d8c87a-98c2-4b6e-b01b-e964cdd9aec9",
          //   name: "Supervisor",
          // },
        ],
      },
      {
        label: "Machine Capacity Setting",
        state: "machine-capacity-setting",
        icon: <IoIosSettings size={20} />,
        isReload: true,
        path: "/lab-system/machine-capacity-setting",
        checkPermission: true,
        permission: [
          {
            permissionID: "b4a47ba3-46da-4636-92c5-b8c746a0374e",
            name: "Administrator",
          },
          // {
          //   permissionID: "64d8c87a-98c2-4b6e-b01b-e964cdd9aec9",
          //   name: "Supervisor",
          // },
        ],
      },
      {
        label: "Mail Setting",
        state: "maill-setting",
        icon: <MdMailOutline size={20} />,
        isReload: true,
        path: "/lab-system/mail-setting",
        checkPermission: true,
        permission: [
          {
            permissionID: "b4a47ba3-46da-4636-92c5-b8c746a0374e",
            name: "Administrator",
          },
          // {
          //   permissionID: "64d8c87a-98c2-4b6e-b01b-e964cdd9aec9",
          //   name: "Supervisor",
          // },
        ],
      },
    ],
  },
];
