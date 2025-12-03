import { useEffect } from "react";
import { ILimitedReleaseOfficialLR } from "../../../../../../interface/OfficialLR";
import { swalWithBootstrapButtons } from "../../../../../../utils/helper/Toasts";
import LimitedReleaseApi from "../../../../../../api/LimitedRelease/LimitedRelease";

type Props = {
  dataOfficicalLR: ILimitedReleaseOfficialLR;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
  tabName: string;
};
const LabSupConfirm = ({
  dataOfficicalLR,
  getNameColumn,
  setGetNameColumn,
  setRefreshKey,
  tabName,
}: Props) => {
  useEffect(() => {
    // console.log(dataOfficicalLR);
    const formattedRejectedTest = dataOfficicalLR.Rejected_Test
      ? dataOfficicalLR.Rejected_Test.split("@")
          .map((item, index) =>
            index === 0 ? item.trim() : "+ " + item.trim()
          )
          .join("<br>")
      : "";

    if (
      getNameColumn === "Lab_Sup_Confirm" &&
      dataOfficicalLR.Lab_Sup_Confirm === null
    ) {
      swalWithBootstrapButtons
        .fire({
          title: "Are you sure?",
          width: "1000px",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes, Confirm!",
          cancelButtonText: "No, cancel",
          reverseButtons: true,
          html: `
          <div style="background-color: #e8f1fa; padding: 12px; border-radius: 6px; font-family: sans-serif; font-size: 14px;">
            <strong style="display: block; margin-bottom: 8px;text-align:left; font-size:14px">LAB Manager</strong>
            <div style="display: grid;grid-template-columns: 1fr 1fr;gap: 8px;justify-items: self-start;">
              <div>Article: ${dataOfficicalLR.Article}</div>
              <div>Category: ${dataOfficicalLR.Category}</div>
              <div>Model: ${dataOfficicalLR.Model_Name}</div>
              <div>Intended use: ${dataOfficicalLR.Intended_Use}</div>
            </div>
            <div style="text-align:left;margin-top:8px">Failed method:</div>
            <div style="text-align:left;margin-top:5px;margin-left:10px; line-height: 1.8">+ ${formattedRejectedTest}</div>
            <div style="text-align:left;margin-top:8px">LAB supervisor validation: ${dataOfficicalLR.Release_Reject}</div>
          </div>
        `,
        })
        .then(async (result) => {
          if (result.isConfirmed) {
            setGetNameColumn("");

            const response =
              await LimitedReleaseApi.addUploadLabSubConfirmOfficialInternalLR({
                ID_Register_Test: dataOfficicalLR.ID_Register_Test,
                Season: dataOfficicalLR.Season,
                Article: dataOfficicalLR.Article,
                Lab_No: dataOfficicalLR.Lab_No,
                Method_Name: dataOfficicalLR.Method_Name,
                tabName: tabName,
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
  }, [getNameColumn, dataOfficicalLR]);

  return <div></div>;
};

export default LabSupConfirm;
