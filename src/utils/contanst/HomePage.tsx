import SLICK_ONE from "../../assets/home/home_one.png";
import SLICK_TWO from "../../assets/home/home_two.png";
import SLICK_THREE from "../../assets/home/home_three.png";

export const SLICK_IMAGE = [
  { name: "home-one", image: SLICK_ONE },
  { name: "home-two", image: SLICK_TWO },
  { name: "home-three", image: SLICK_THREE },
];

export const DETERMINATION_MENU = [
  {
    name: "TEST BOOKING",
    state: "/lab-system/test-booking",
    childrenList: [
      {
        name: "MATERIAL",
        state: "/lab-system/test-booking/material",
        className: "menu_bar_child",
      },
      {
        name: "FINISHED GOOD",
        state: "/lab-system/test-booking/finished-good",
        className: "menu_bar_child",
      },
      {
        name: "LIMITED RELEASE",
        state: "/lab-system/test-booking/limited-release",
        className: "menu_bar_child",
      },
    ],
  },
  {
    name: "SAMPLE BORROWING",
    state: "/lab-system/test-determination/sample-borrowing",
    childrenList: [
      {
        name: "REGISTER",
        state: "/lab-system/test-determination/register",
        className: "menu_bar_child",
      },
      {
        name: "BORROWING STATUS",
        state: "/lab-system/test-determination/borrowing-status",
        className: "menu_bar_child",
      },
      {
        name: "ANALYSIS",
        state: "/lab-system/test-determination/analysis",
        className: "menu_bar_child",
      },
    ],
  },
];

export const INTERGRATION_MENU = [
  {
    name: "TEST CONDITION",
    state: "/lab-system/test-condition",
    childrenList: [
      {
        name: "TEST ASSIGNMENT",
        state: "/lab-system/test-condition/test-assignment",
        className: "menu_bar_child",
      },
      {
        name: "PRODUCTIVITY REVIEW",
        state: "/lab-system/test-condition/productivity-review",
        className: "menu_bar_child",
      },
      {
        name: "REPORT UPLOAD STATUS",
        state: "/lab-system/test-condition/report-intergation",
        className: "menu_bar_child",
      },
    ],
  },
  {
    name: "TESTING STATUS",
    state: "/lab-system/intergration/testing-status",
    childrenList: [
      {
        name: "MATERIAL",
        state: "/lab-system/intergration/testing-status/material",
        className: "menu_bar_child",
      },
      {
        name: "FGT / CT-09 / CMA",
        state: "/lab-system/intergration/testing-status/fgt-ct09-cma",
        className: "menu_bar_child",
      },
      {
        name: "LIMITED RELEASE",
        state: "/lab-system/intergration/testing-status/limited-release",
        className: "menu_bar_child",
      },
    ],
  },
];
