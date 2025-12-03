import ExportExcelApi from "../../../../../../../../../../../api/ExportExcel/ExportExcel";
import RegisterTestApi from "../../../../../../../../../../../api/RegisterTest/RegisterTest";
import { IRegisterTestMainArtList } from "../../../../../../../../../../../interface/RegisterTest";
import { swalWithBootstrapButtons } from "../../../../../../../../../../../utils/helper/Toasts";

type Props = {
  name: any;
  clicked: any;
  points: any;
  getChooseRow: IRegisterTestMainArtList;
  setRefreshKey: (item: any) => void;
  setSearchForRegisterTest: (data: any) => void;
};

const View = ({
  name,
  clicked,
  points,
  getChooseRow,
  setRefreshKey,
  setSearchForRegisterTest,
}: Props) => {
  const onConfirmShareSubArt = () => {
    swalWithBootstrapButtons
      .fire({
        title: "Are you sure?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, Confirm!",
        cancelButtonText: "No, cancel",
        reverseButtons: true,
      })
      .then(async (result) => {
        if (result.isConfirmed) {
          const response = await RegisterTestApi.confirmShareSubArt(
            getChooseRow
          );

          if (response.data.status === 200) {
            swalWithBootstrapButtons.fire({
              title: "Success",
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
          }
        }
      });
  };

  const onViewModelID = () => {
    setSearchForRegisterTest((prev: any) => ({
      ...prev,
      Model_ID: getChooseRow.Model_ID,
    }));
  };

  const onExportExcel = async () => {
    try {
      const response = await ExportExcelApi.getShareSubArt();
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "Main Article Report.xls");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error: any) {
      console.log(error);
    }
  };

  return (
    <>
      {clicked && name === "View_Article_List" && (
        <div
          style={{
            position: "absolute",
            top: `${points.y}px`,
            left: `${points.x}px`,
            boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 12px",
            zIndex: 9999,
          }}
          className="flex flex-col gap-4 rounded bg-[#1a2035] p-5 text-white transition-all duration-300 ease-in-out"
        >
          <div
            className="hover:text-[#265fe2] cursor-pointer"
            onClick={onConfirmShareSubArt}
          >
            Confirm
          </div>
          <div
            className="hover:text-[#265fe2] cursor-pointer"
            onClick={onViewModelID}
          >
            View
          </div>
          <div
            className="hover:text-[#265fe2] cursor-pointer"
            onClick={onExportExcel}
          >
            Export Excel
          </div>
        </div>
      )}
    </>
  );
};

export default View;
