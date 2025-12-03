import * as Yup from "yup";
import { useFormik } from "formik";

import { AnnouncementFromCustomerSentMailProps } from "../../../utils/props/AnnouncementFromCustomer";
import { IAttachmentFileAnnouncementFromCustomer } from "../../../utils/interface/AnnouncementFromCustomer";

import Modal from "../../Modal/Modal";
import ModalBody from "../../Modal/ModalBody";
import ModalHeader from "../../Modal/ModalHeader";
import Button from "../../common/Button";

import { useEffect, useState } from "react";
import SelectedMultiple from "../../common/SelectedMultiple";
import { DEPARTMENT_MULTIPLE_LIST } from "../../../utils/contanst/Common";
import { ANNOUNCEMENT_FROM_CUSTOMER_TABS } from "../../../utils/contanst/AnnouncementFromCustomer";

import EXCEL_ICON from "../../../assets/icons/Excel.png";
import WORD_ICON from "../../../assets/icons/Word.png";
import PPT_ICON from "../../../assets/icons/PowerPoint.png";
import PDF_ICON from "../../../assets/icons/PDF.png";
import MAIL_ICON from "../../../assets/icons/Email.png";

import { Toast } from "../../../utils/helper/Toasts";
import AnnouncementWithCustomerApi from "../../../api/AnnouncementFromCustomer/AnnouncementFromCustomer";

const AnnouncementFromCustomerSentMail = ({
  modal,
  setModal,
  data,
}: AnnouncementFromCustomerSentMailProps) => {
  const [
    attchmentFileAnnouncementFromCustomer,
    setAttachmentFileAnnouncementFromCustomer,
  ] = useState<IAttachmentFileAnnouncementFromCustomer[]>([]);

  // ACTION
  const onExportFile = (file: string, name: string) => {
    const fileUrl = `${
      import.meta.env.VITE_URLS
    }file-url/get-attachment-file-announcement-from-customer?Attachment=${file}`;

    fetch(fileUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.blob();
      })
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${name}`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
      })
      .catch((error) => {
        console.error("There was a problem with the fetch operation:", error);
      });
  };

  const validationSchema = Yup.object().shape({
    Department: Yup.array()
      .of(
        Yup.object().shape({
          label: Yup.string().required("Label is required"),
          value: Yup.string().required("value is required"),
        })
      )
      .min(1, "At least one department is required")
      .required("Department is required"),
  });

  const formik = useFormik({
    initialValues: {
      Department: "",
    },
    validationSchema,
    onSubmit: async (dataForm) => {
      try {
        const response =
          await AnnouncementWithCustomerApi.sendMailAnnouncementFromCustomer({
            ...dataForm,
            ...data,
          });

        if (response.status === 201) {
          Toast.fire({
            icon: "success",
            title: response.data.message,
          });
          setModal(!modal);
        }
      } catch (error: any) {
        Toast.fire({
          icon: "error",
          title: error.response.data.message,
        });
      }
    },
  });
  // ACTION

  // FETCH
  const fetchAttachmentFileAnnouncementFromCustomerList = async () => {
    try {
      const response =
        await AnnouncementWithCustomerApi.getAttachmentFileAnnouncementFromCustomerList(
          {
            ...data,
            Version: ANNOUNCEMENT_FROM_CUSTOMER_TABS[0].state,
            Sort: "asc",
          }
        );

      if (response.status === 201) {
        setAttachmentFileAnnouncementFromCustomer(response.data.data);
      }
    } catch (error: any) {
      Toast.fire({
        icon: "error",
        title: error.response.data.message,
      });
    }
  };

  useEffect(() => {
    if (modal) {
      fetchAttachmentFileAnnouncementFromCustomerList();
    }
  }, [modal, data]);
  // FETCH

  const checkTypeFile = (item: string) => {
    const fileExtension = item.split(".").pop()?.toLowerCase();
    switch (fileExtension) {
      case "xls":
      case "xlsx":
        return EXCEL_ICON;
      case "doc":
      case "docx":
        return WORD_ICON;
      case "ppt":
      case "pptx":
        return PPT_ICON;
      case "pdf":
        return PDF_ICON;
      case "msg":
        return MAIL_ICON;
      default:
        return "";
    }
  };
  return (
    <Modal
      alignModel="center"
      classNameWidth="w-[750px]"
      openModal={modal}
      setOpenModal={setModal}
    >
      <form onSubmit={formik.handleSubmit}>
        <ModalHeader setOpenModal={setModal}>
          Announcement from Customer
        </ModalHeader>
        <ModalBody>
          <div className="flex items-center gap-2">
            <div className="w-[75px] bg-[#ececec] py-2 text-center tracking-wider font-semibold">
              TO
            </div>
            <div className="w-[600px]">
              <SelectedMultiple
                label={""}
                name="Department"
                options={DEPARTMENT_MULTIPLE_LIST}
                value={formik.values.Department}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Department && formik.touched.Department
                    ? formik.errors.Department
                    : null
                }
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-[75px] bg-[#ececec] py-2 text-center tracking-wider font-semibold">
              SUBJECT
            </div>
            <div className="text-base">New announcement from Customer</div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="w-[150px] bg-[#ececec] py-2 text-center tracking-wider font-semibold">
              FILE ATTACHMENT
            </div>
            <div className="text-base grid grid-cols-4 gap-2">
              {attchmentFileAnnouncementFromCustomer.map(
                (itemAttachmentFile, indexAttachmentFile: number) => (
                  <a
                    key={indexAttachmentFile}
                    onClick={() =>
                      onExportFile(
                        itemAttachmentFile.File,
                        itemAttachmentFile.File_Name
                      )
                    }
                  >
                    <div className="flex gap-2 items-center box-border px-2 py-3 bg-[#f2f2f2] cursor-pointer">
                      <img
                        src={checkTypeFile(itemAttachmentFile.File_Name)}
                        alt="Excel"
                        className="w-[15px] object-cover"
                      />
                      <div className="text-xs truncate">
                        {itemAttachmentFile.File_Name.split(".")[0]}
                      </div>
                    </div>
                  </a>
                )
              )}
            </div>

            <div className="bg-[#dadada]/50 box-border p-5">
              <div className="text-lg font-semibold">
                New announcement from Customer
              </div>
              <br />
              <div>Dear LYV Group,</div>
              <div>
                The New Alignment about {data.Announcement_Content} was aligned
                on
                {data.Announcement_Date}. Please check the new announcement in
                the link below and follow the updated information from now on.
                In case the link does not work, please log-in manually to Lab
                system and download the information with the Number {data.No}.
                Please refrain from further inquiries, if you receive this email
                your access will work..
              </div>
              <div>---------------------------------</div>
              <div>
                {data.Announcement_Content} - {data.Announcement_Date} - Number{" "}
                {data.No}
              </div>
            </div>
          </div>

          <div className="w-[235px] bg-[#dadada]/50 box-border p-3 tracking-wider font-semibold">
            <a
              target="_blank"
              href={`${
                import.meta.env.VITE_WEB_URLS
              }lab-system/lab-information/announcement-from-customer`}
            >
              Announcement from customer
            </a>
          </div>
        </ModalBody>
        <div className="flex gap-2 justify-end items-center p-4 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
          <button
            type="submit"
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            Send
          </button>
          <Button
            label={"Cancel"}
            type="button"
            onClick={() => setModal(false)}
            className="bg-red-500  hover:bg-red-500/90 focus:ring-red-400/60"
          />
        </div>
      </form>
    </Modal>
  );
};

export default AnnouncementFromCustomerSentMail;
