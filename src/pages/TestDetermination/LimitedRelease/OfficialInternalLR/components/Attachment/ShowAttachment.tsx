import { useEffect, useRef, useState } from "react";
import { IAttachmentFileOfficialLR, ILimitedReleaseOfficialLR } from "../../../../../../interface/OfficialLR";
import EXCEL_ICON from "../../../../../../assets/icons/Excel.png";
import WORD_ICON from "../../../../../../assets/icons/Word.png";
import PPT_ICON from "../../../../../../assets/icons/PowerPoint.png";
import PDF_ICON from "../../../../../../assets/icons/PDF.png";
import IMAGE_ICON from "../../../../../../assets/icons/Image.png";
import useContextMenuLeft from "../../../../../../hook/useContextMenuLeft";
import Modal from "../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../components/Modal/ModalBody";
import { ConvertAllDate } from "../../../../../../utils/helper/convert";
import { BsThreeDotsVertical } from "react-icons/bs";
import Typography from "../../../../../../components/common/Typography";
import { PiExport } from "react-icons/pi";
import { FaRegTrashCan } from "react-icons/fa6";
import * as Yup from "yup";
import { useFormik } from "formik";
import Select from "../../../../../../components/common/Select";
import { IoMdClose } from "react-icons/io";
import { IoWarning } from "react-icons/io5";
import { swalWithBootstrapButtons, Toast } from "../../../../../../utils/helper/Toasts";
import LimitedReleaseApi from "../../../../../../api/LimitedRelease/LimitedRelease";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";
import { useAppSelector } from "../../../../../../hook/useAppSelector";
import { RootState } from "../../../../../../store";

type Props = {
    dataOfficicalLR: ILimitedReleaseOfficialLR;
    getNameColumn: string;
    setGetNameColumn: (column: string) => void;
    setRefreshKey: (item: any) => void;
    tabName: string;
};

const ShowAttachment = ({
    dataOfficicalLR,
    getNameColumn,
    setGetNameColumn,
    setRefreshKey,
    tabName,
}: Props) => {
    const [openModal, setOpenModal] = useState<boolean>(false);
    const [attchmentFileOfficicalLR, setAttachmentFileOfficicalLR] =
        useState<IAttachmentFileOfficialLR[]>([]);
    const [
        getChooseRowAttchmentFileOfficicalLR,
        setGetChooseRowAttchmentFileOfficicalLR,
    ] = useState<IAttachmentFileOfficialLR | any>({});
    const [refreshKeyAttachmentFile, setRefreshKeyAttachmentFile] =
        useState<number>(0);
    const [openChooseTypeModal, setOpenChooseTypeModal] = useState(false);
    // const [attachments, setAttachments] = useState<IAttachmentFileOfficialLR[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { contextMenuRef, clicked, setClicked, points, setPoints } =
        useContextMenuLeft();
    const [openGroup, setOpenGroup] = useState<string[]>([]);
    const { user } = useAppSelector((state: RootState) => state.authState);


    const attachmentTypes = [
        { value: "", name: "" },
        { value: "Attachment_DTR", name: "DTR" },
        { value: "Attachment_FTR", name: "FTR" },
        { value: "Attachment_FGT", name: "FGT" },
        { value: "Attachment_FIT_Test_Report", name: "FIT Test Report" },
        { value: "Attachment_Wear_Test_Report", name: "Wear Test Report" },
        { value: "Attachment_Email_LO", name: "The alignment E-mail with LO" },
        { value: "Attachment_Email_T2", name: "The commitment E-mail from T2" },
    ];

    const checkTypeFile = (item: string) => {
        const ext = item.split(".").pop()?.toLowerCase();
        switch (ext) {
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
            case "png":
                return IMAGE_ICON;
            case "jpg":
                return IMAGE_ICON;
            default:
                return "";
        }
    };

    const fetchAttachmentFileOfficicalLR = async () => {
        try {
            const response =
                await LimitedReleaseApi.getAttachmentFileOfficicalLR({
                    ID_Register_Test: dataOfficicalLR.ID_Register_Test,
                    Season: dataOfficicalLR.Season,
                    Article: dataOfficicalLR.Article,
                    Lab_No: dataOfficicalLR.Lab_No,
                    tabName: tabName,
                });

            if (response.status === 201) {
                setAttachmentFileOfficicalLR(response.data.data);
            }
        } catch (error: any) {
            Toast.fire({
                icon: "error",
                title: error.response.data.message,
            });
        }
    };

    const formik = useFormik({
        initialValues: { Attachment_Type: "" },
        validationSchema: Yup.object({
            Attachment_Type: Yup.string().required("Please select attachment type!"),
        }),
        onSubmit: () => {
            // console.log(data)
            fileInputRef.current?.click();
        },
    });

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        try {
            const files = e.target.files;
            // console.log(dataOfficicalLR)
            if (files) {
                for (let i = 0; i < files.length; i++) {
                    await LimitedReleaseApi.uploadAttachmentOfficialInternalLR(files[i], {
                        ...dataOfficicalLR,
                        Attachment_Type: formik.values.Attachment_Type,
                        tabName: tabName,
                    });
                }
                setOpenChooseTypeModal(false);
                setRefreshKeyAttachmentFile((oldKey: any) => oldKey + 1);
                return Toast.fire({
                    icon: "success",
                    title: "Uploaded successfully!",
                });
            }
        } catch (error: any) {
            Toast.fire({
                icon: "error",
                title: error.response.data.message,
            });
        }

    };

    const onExportFile = (file: string, name: string) => {
        const fileUrl = `${import.meta.env.VITE_URLS}file-url/get-limited-release-attachment?Attachment=${file}`;

        if (["pdf", "jpg", "png"].includes(name.split(".")[1])) {
            window.open(fileUrl, "_blank");
            return;
        }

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
                link.download = name;
                document.body.appendChild(link);
                link.click();
                link.remove();
                window.URL.revokeObjectURL(url);
            })
            .catch((error) => {
                console.error("There was a problem with the fetch operation:", error);
            });
    };


    const onDeleteAttachmentFileOfficialInternalLR = async (
        ID: string
    ) => {
        try {
            swalWithBootstrapButtons
                .fire({
                    title: "Are you sure?",
                    text: "You won't be able to recover this!",
                    icon: "warning",
                    showCancelButton: true,
                    confirmButtonText: "Yes, delete it!",
                    cancelButtonText: "No, cancel",
                    reverseButtons: true,
                })
                .then(async (result) => {
                    if (result.isConfirmed) {
                        try {
                            const response =
                                await LimitedReleaseApi.removeAttachmentOfficialInternalLR(
                                    ID
                                );
                            if (response.status === 200) {
                                swalWithBootstrapButtons.fire({
                                    title: "Delete",
                                    text: response.data.message,
                                    icon: "success",
                                });
                                setClicked((prevClicked: any) => !prevClicked);
                                setRefreshKeyAttachmentFile((oldKey: any) => oldKey + 1);
                            } else {
                                swalWithBootstrapButtons.fire({
                                    title: "Error",
                                    text: response.data.message,
                                    icon: "error",
                                });
                            }
                        } catch (error: any) {
                            Toast.fire({
                                icon: "error",
                                title: error.response.data.message,
                            });
                        }
                    }
                });
        } catch (error: any) {
            Toast.fire({
                icon: "error",
                title: error.response.data.message,
            });
        }
    };

    const toggleGroup = (groupValue: any) => {
        setOpenGroup((prev: any) =>
            prev.includes(groupValue)
                ? prev.filter((g: any) => g !== groupValue)
                : [...prev, groupValue]
        );
    };

    useEffect(() => {
        if (getNameColumn === "Show_Attachment") {
            fetchAttachmentFileOfficicalLR()
            setGetNameColumn("");
            setOpenModal(true);
            setOpenChooseTypeModal(false)
            setOpenGroup([]);
        }
    }, [getNameColumn, dataOfficicalLR]);

    useEffect(() => {
        fetchAttachmentFileOfficicalLR()
    }, [refreshKeyAttachmentFile])

    useEffect(() => {
        if (!openModal) {
            setGetNameColumn("");
            setRefreshKey((oldKey: any) => oldKey + 1)

        }
    }, [openModal]);
    return (
        <>
            <Modal
                alignModel="right"
                openModal={openModal}
                setOpenModal={setOpenModal}
                style={{ width: "400px" }}
            >
                <ModalHeader setOpenModal={setOpenModal}>Attachment</ModalHeader>
                <ModalBody>
                    <div className="flex flex-row items-center gap-2 font-bold text-red-600">
                        <div>
                            <IoWarning size={23} />
                        </div>
                        <div>
                            Warning: Please ensure that you attach all necessary files with
                            the correct information
                        </div>
                    </div>
                    {/* <div className="h-[50px] bg-[#c8e8fd] mt-[5px] px-5 py-4 tracking-wider">
                        Lab No: {dataOfficicalLR.Lab_No}
                    </div> */}
                    <div className="relative h-screen flex flex-col">
                        <div className="h-[70vh] overflow-y-auto flex flex-col gap-2">
                            <div className="flex flex-col gap-4 pr-2">
                                {attachmentTypes.map((group) => {
                                    const groupFiles = attchmentFileOfficicalLR.filter(
                                        (x) => x.Type_Name === group.value
                                    );

                                    if (groupFiles.length === 0) return null;

                                    const isOpen = openGroup.includes(group.value);

                                    return (
                                        <div key={group.value} className="border rounded-lg bg-white shadow-sm">
                                            <div
                                                className="flex items-center justify-between px-3 py-2 bg-gray-200 cursor-pointer hover:bg-[#cedaf7]"
                                                onClick={() => toggleGroup(group.value)}
                                            >
                                                <span className="font-semibold">{group.name}</span>
                                                <span>{isOpen ? <IoIosArrowForward /> : <IoIosArrowDown />}</span>
                                            </div>
                                            {!isOpen && (
                                                <div className="flex flex-col gap-2 p-2">
                                                    {groupFiles.map((file, index) => (
                                                        <div
                                                            key={index}
                                                            className="flex gap-3 items-start p-2 rounded-lg hover:bg-gray-50 border"
                                                        >
                                                            <div className="w-[50px]">
                                                                <img
                                                                    src={checkTypeFile(file.Attachment_Name)}
                                                                    className="w-[50px]"
                                                                />
                                                            </div>

                                                            <div className="flex-1 min-w-0">
                                                                <div className="font-medium truncate">
                                                                    {file.Attachment_Name.split(".")[0]}
                                                                </div>
                                                                <div className="text-sm">Created by: {file.User_Name}</div>
                                                                <div className="text-sm">
                                                                    Dated by: {ConvertAllDate(file.Dated_User)}
                                                                </div>
                                                            </div>

                                                            <BsThreeDotsVertical
                                                                size={20}
                                                                className="cursor-pointer"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    setClicked((prev) => !prev);
                                                                    setPoints({ x: e.pageX, y: e.pageY });
                                                                    setGetChooseRowAttchmentFileOfficicalLR(file);
                                                                }}
                                                            />
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div
                            ref={contextMenuRef}
                            className={`${clicked ? "block " : "hidden "
                                } transition-all ease-out duration-300 overflow-y-auto overflow-x-hidden fixed top-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%)] max-h-full`}
                        >
                            <div
                                style={{
                                    position: "absolute",
                                    top: `${points.y - 30}px`,
                                    right: `10px`,
                                    boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 12px",
                                    width: "120px",
                                }}
                                className="flex flex-col gap-2 rounded bg-white p-3 transition-all duration-300 ease-in-out"
                            >
                                <Typography
                                    name="Setting"
                                    className="text-sm font-bold tracking-wider"
                                />
                                <div
                                    className="flex flex-row gap-2 items-center hover:text-[#265fe2] cursor-pointer text-[12px]"
                                    onClick={() =>
                                        onExportFile(
                                            getChooseRowAttchmentFileOfficicalLR.Attachment,
                                            getChooseRowAttchmentFileOfficicalLR.Attachment_Name
                                        )
                                    }
                                >
                                    <PiExport size={18} /> Export File
                                </div>
                                {(user.department === import.meta.env.VITE_IT ||
                                    [
                                        "LVL51150",
                                        "29045",
                                        "34413",
                                        "29409",
                                        "20770",
                                    ].includes(user.userid)) &&
                                    user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") &&
                                    dataOfficicalLR.Lab_Sup_Confirm === null &&
                                    (
                                        <>
                                            <div
                                                className="flex flex-row gap-2 items-center hover:text-[#265fe2] cursor-pointer text-[12px]"
                                                onClick={() =>
                                                    onDeleteAttachmentFileOfficialInternalLR(
                                                        getChooseRowAttchmentFileOfficicalLR.ID
                                                    )
                                                }
                                            >
                                                <FaRegTrashCan size={18} /> Delete
                                            </div>
                                        </>
                                    )
                                }
                            </div>
                        </div>

                    </div>
                </ModalBody>
                {(user.department === import.meta.env.VITE_FD ||
                    user.department === import.meta.env.VITE_IT ||
                    [
                        "LVL51150",
                        "29045",
                        "34413",
                        "29409",
                        "20770",
                    ].includes(user.userid)) &&
                    user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") &&
                    dataOfficicalLR.Lab_Sup_Confirm === null &&
                    (dataOfficicalLR.Document_Check !== "Release" ||
                        dataOfficicalLR.Release_Reject === "To be aligned with LO") && (
                        <>
                            <label
                                onClick={() => {
                                    formik.resetForm();
                                    setOpenChooseTypeModal(true)
                                }}
                                className="cursor-pointer fixed bottom-[20px] left-1/2 -translate-x-1/2 text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
                            >
                                Attachment File
                            </label>
                        </>
                    )}

                {openChooseTypeModal && (
                    <div
                        className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-40 flex justify-center items-center z-[9999]"
                        onClick={() => setOpenChooseTypeModal(false)}
                    >
                        <div
                            className="bg-white rounded-lg p-5 w-[300px]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center py-2 justify-between border-b rounded-t dark:border-gray-600">
                                <h3 className="text-xl font-semibold text-gray-600 dark:text-white">Attachment Type</h3>
                                <button
                                    type="button"
                                    className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                                    onClick={() => setOpenChooseTypeModal(false)}
                                >
                                    <IoMdClose />
                                </button>
                            </div>
                            <form onSubmit={formik.handleSubmit}>
                                <Select
                                    label={"Attachment Type"}
                                    name="Attachment_Type"
                                    options={attachmentTypes}
                                    value={formik.values.Attachment_Type}
                                    onChange={formik.handleChange}
                                    classNameLabel={"py-3"}
                                />
                                <div className="text-red-600 text-xs">
                                    {formik.errors.Attachment_Type &&
                                        formik.touched.Attachment_Type
                                        ? formik.errors.Attachment_Type
                                        : null}
                                </div>
                                <button
                                    className="w-full bg-blue-600 text-white p-2 mt-4 rounded hover:bg-blue-700"
                                    type="submit"

                                >
                                    Add File
                                    <input
                                        className="hidden"
                                        type="file"
                                        multiple
                                        accept={".xls,.xlsx,.doc,.docx,.ppt,.pptx,.pdf"}
                                    // onChange={(e) => onUploadFile(e)}
                                    />
                                </button>
                                <input
                                    type="file"
                                    multiple
                                    accept=".xls,.xlsx,.doc,.docx,.ppt,.pptx,.pdf"
                                    ref={fileInputRef}
                                    className="hidden"
                                    onChange={(e) => handleFileChange(e)}
                                />
                            </form>
                        </div>
                    </div>
                )}

            </Modal>
        </>
    )
}

export default ShowAttachment
