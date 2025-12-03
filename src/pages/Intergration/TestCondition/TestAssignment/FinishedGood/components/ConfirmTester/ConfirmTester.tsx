import { useEffect } from "react";
import { ITestAssignment } from "../../../../../../../interface/TestAssignment";
import { swalWithBootstrapButtons } from "../../../../../../../utils/helper/Toasts";
import TestAssignmentApi from "../../../../../../../api/TestAssignment/TestAssignment";

type Props = {
  finishedGoodData: ITestAssignment;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
};

const ConfirmTester = ({
  finishedGoodData,
  getNameColumn,
  setGetNameColumn,
  setRefreshKey,
}: Props) => {
  useEffect(() => {
    if (getNameColumn === "Tester_ID") {
      swalWithBootstrapButtons
        .fire({
          title: "Are you sure?",
          // text: "You won't be able to recover this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes, Confirm!",
          cancelButtonText: "No, cancel",
          reverseButtons: true,
        })
        .then(async (result) => {
          if (result.isConfirmed) {
            setGetNameColumn("");

            const response =
              await TestAssignmentApi.addUpdateFinishedGoodConfirmTester({
                Method_Name: finishedGoodData.Method_Name,
                Lab_No: finishedGoodData.Lab_No,
                Article: finishedGoodData.Article,
                ID_Register_Test: finishedGoodData.ID_Register_Test,
                Season: finishedGoodData.Season,
              });

            if (response.data.status === 200) {
              swalWithBootstrapButtons.fire({
                title: "Confirm",
                text: response.data.message,
                icon: "success",
              });
              setRefreshKey((oldKey: any) => oldKey + 1);
            } else {
              swalWithBootstrapButtons.fire({
                title: "Error",
                text: response.data.message,
                icon: "error",
              });
              setRefreshKey((oldKey: any) => oldKey + 1);
            }
          } else {
            setGetNameColumn("");
          }
        });
    }
  }, [getNameColumn, finishedGoodData]);

  return <div></div>;
};

export default ConfirmTester;
