import cuid from "cuid";
import * as Yup from "yup";
import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { UserManagementFormProps } from "../../../utils/props/UserManagement";
import {
  IUserForm,
  IUserLeader,
  IUserManager,
  IValidationErrors,
} from "../../../interface/User";
import UserApi from "../../../api/User/User";
import useDebouncedCallback from "../../../hook/useDebouncedCallback";
import { Toast } from "../../../utils/helper/Toasts";
import Modal from "../../Modal/Modal";
import ModalHeader from "../../Modal/ModalHeader";
import ModalBody from "../../Modal/ModalBody";
import Input from "../../common/Input";
import Select from "../../common/Select";
import { CATEGORY_MULTIPLE_LIST } from "../../../utils/contanst/Common";
import Typography from "../../common/Typography";
import { AiOutlinePlusCircle } from "react-icons/ai";
import { FaRegTrashAlt } from "react-icons/fa";
import ModalFooter from "../../Modal/ModalFooter";
import SelectedMultiple from "../../common/SelectedMultiple";

const UserManagementForm = ({
  data,
  setRefreshKey,
  openModal,
  setOpenModal,
  checkFunction,
}: UserManagementFormProps) => {
  // LEADER
  const [leaderList, setLeaderList] = useState<IUserLeader | any>([]);
  // LEADER

  // MANAGER
  const [managerList, setManagerList] = useState<IUserManager | any>([]);
  const [validationErrors, setValidationErrors] = useState<IValidationErrors>(
    {}
  );
  // MANAGER

  const [getInfoDepartment, setGetInfoDepartment] = useState([
    {
      name: "",
      value: "",
    },
  ]);
  const [getInfoPermission, setGetInfoPermission] = useState([
    {
      name: "",
      value: "",
    },
  ]);

  const getDepartment = async () => {
    try {
      const response = await UserApi.getInfoDepartment();

      const transferData = response.data.data.map((item: any) => {
        return {
          name: item.Department_Name,
          value: item.Department_ID,
        };
      });

      setGetInfoDepartment([...getInfoDepartment, ...transferData]);
    } catch (error: any) {
      console.log(error);
    }
  };

  const getPermission = async () => {
    try {
      const response = await UserApi.getInfoPermission();

      const transferData = response.data.data.map((item: any) => {
        return {
          name: item.Permission_Name,
          value: item.Permission_ID,
        };
      });

      setGetInfoPermission([...getInfoPermission, ...transferData]);
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    getDepartment();
    getPermission();
  }, []);

  const onChangeUserID = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    formik.setFieldValue("UserID", value);
    debounceLog(value);
  };

  const debounceLog = useDebouncedCallback(async (value: string) => {
    try {
      const response = await UserApi.getInfoUserName({ userid: value });

      if (response.data.status === 200) {
        formik.setFieldValue("Name", response.data.data);
      } else {
        formik.setFieldValue("Name", "");
      }
    } catch (error: any) {
      console.log(error);
    }
  }, 1000);

  let condition = {
    UserID: Yup.string().required("Please enter userid!"),
    Name: Yup.string().required("Please enter userid is exactly!"),
    Department_ID: Yup.string().required("Please enter department!"),
    Permission_ID: Yup.string().required("Please enter permission!"),
  };

  let validationSchema = Yup.object().shape(condition);

  const formik = useFormik({
    initialValues: {
      UserID: checkFunction === "edit" ? data.UserID : "",
      Name: checkFunction === "edit" ? data.Name : "",
      Department_ID: checkFunction === "edit" ? data.Department_ID : "",
      Permission_ID: checkFunction === "edit" ? data.Permission_ID : "",
      IsAction: checkFunction === "edit" ? data.IsAction : false,
      Category: checkFunction === "edit" ? data.Category : "",
    },
    validationSchema,
    onSubmit: async (data: IUserForm) => {
      const errors = validate();

      if (
        Object.keys(errors).length > 0 &&
        (data.Department_ID === import.meta.env.VITE_FD ||
          data.Department_ID === import.meta.env.VITE_LAB)
      ) {
        setValidationErrors(errors);
      } else {
        if (checkFunction === "edit") {
          try {
            const response = await UserApi.editUser({
              ...data,
              leaderList: leaderList,
              managerList: managerList,
            });

            if (response.data.status === 200) {
              Toast.fire({
                icon: "success",
                title: response.data.message,
              });
              setRefreshKey((oldKey: any) => oldKey + 1);
              setOpenModal(!openModal);
            } else {
              Toast.fire({
                icon: "error",
                title: response.data.message,
              });
            }
          } catch (error: any) {
            console.log(error);
          }
        } else {
          try {
            const response = await UserApi.addUser({
              ...data,
              leaderList: leaderList,
              managerList: managerList,
            });

            if (response.data.status === 200) {
              Toast.fire({
                icon: "success",
                title: response.data.message,
              });
              setRefreshKey((oldKey: any) => oldKey + 1);
              setOpenModal(!openModal);
            } else {
              Toast.fire({
                icon: "error",
                title: response.data.message,
              });
            }
          } catch (error: any) {
            console.log(error);
          }
        }
      }
    },
  });

  if (formik.values.Department_ID === "96b7d512-6227-4888-9234-b5c14ce07bd1") {
    validationSchema = validationSchema.shape({
      Category: Yup.string().required("Please enter category!"),
    });
  }

  // LEADER
  const addLeader = async () => {
    if (formik.values.UserID === "" && formik.values.Name === "") {
      return Toast.fire({
        icon: "error",
        title: "Please enter your userid",
      });
    }

    const newLeader: IUserLeader = {
      ID: cuid(),
      UserID: formik.values.UserID,
      Leader_ID: "",
      Leader_Name: "",
    };
    setLeaderList([...leaderList, newLeader]);
  };

  const removeLeader = async (ID: string) => {
    setLeaderList((prev: any) => {
      return prev.filter((item: IUserLeader) => item.ID !== ID);
    });
  };

  const handleLeaderIDChange = async (ID: string, value: string) => {
    setLeaderList((prevList: any) =>
      prevList.map((item: IUserLeader) =>
        item.ID === ID ? { ...item, Leader_ID: value } : item
      )
    );

    setValidationErrors((prev) => ({
      ...prev,
      leaderForm: {
        ...prev.leaderForm,
        [ID]:
          prev.leaderForm?.[ID as any]?.filter(
            (msg) => !msg.includes("Manager ID")
          ) || [],
      },
    }));

    debouncedFetchLeaderInfo(ID, value);
  };

  const debouncedFetchLeaderInfo = useDebouncedCallback(
    async (ID: string, value: string) => {
      try {
        const response = await UserApi.getInfoUserName({ userid: value });

        if (response.data.status === 200) {
          setLeaderList((prevList: any) =>
            prevList.map((item: IUserLeader) =>
              item.ID === ID
                ? { ...item, Leader_Name: response.data.data }
                : item
            )
          );

          setValidationErrors((prev) => ({
            ...prev,
            managerForm: {
              ...prev.managerForm,
              [ID]:
                prev.managerForm?.[ID as any]?.filter(
                  (msg) => !msg.includes("Manager Name")
                ) || [],
            },
          }));
        } else {
          setLeaderList((prevList: any) =>
            prevList.map((item: IUserLeader) =>
              item.ID === ID ? { ...item, Leader_Name: "" } : item
            )
          );
        }
      } catch (error: any) {
        console.log(error);
      }
    },
    1000
  );
  // LEADER

  // ADD MANAGER
  const addManager = async () => {
    if (formik.values.UserID === "" && formik.values.Name === "") {
      return Toast.fire({
        icon: "error",
        title: "Please enter your userid",
      });
    }

    const newManager: IUserManager = {
      ID: cuid(),
      UserID: formik.values.UserID,
      Manager_ID: "",
      Manager_Name: "",
    };
    setManagerList([...managerList, newManager]);
  };

  const removeManager = async (ID: string) => {
    setManagerList((prev: any) => {
      return prev.filter((item: IUserManager) => item.ID !== ID);
    });
  };

  const handleManagerIDChange = async (ID: string, value: string) => {
    setManagerList((prevList: any) =>
      prevList.map((item: IUserManager) =>
        item.ID === ID ? { ...item, Manager_ID: value } : item
      )
    );

    setValidationErrors((prev) => ({
      ...prev,
      managerForm: {
        ...prev.managerForm,
        [ID]:
          prev.managerForm?.[ID as any]?.filter(
            (msg) => !msg.includes("Manager ID")
          ) || [],
      },
    }));

    debouncedFetchManagerInfo(ID, value);
  };

  const debouncedFetchManagerInfo = useDebouncedCallback(
    async (ID: string, value: string) => {
      try {
        const response = await UserApi.getInfoUserName({ userid: value });

        if (response.data.status === 200) {
          setManagerList((prevList: any) =>
            prevList.map((item: IUserManager) =>
              item.ID === ID
                ? { ...item, Manager_Name: response.data.data }
                : item
            )
          );

          setValidationErrors((prev) => ({
            ...prev,
            managerForm: {
              ...prev.managerForm,
              [ID]:
                prev.managerForm?.[ID as any]?.filter(
                  (msg) => !msg.includes("Manager Name")
                ) || [],
            },
          }));
        } else {
          setManagerList((prevList: any) =>
            prevList.map((item: IUserManager) =>
              item.ID === ID ? { ...item, Manager_Name: "" } : item
            )
          );
        }
      } catch (error: any) {
        console.log(error);
      }
    },
    1000
  );

  const validate = () => {
    const errors: IValidationErrors = {};

    const leaderFormError: { [key: number]: string[] } = {};
    leaderList.forEach((item: any) => {
      const leaderErrorMessages: string[] = [];

      if (item.Leader_ID.trim() === "") {
        leaderErrorMessages.push("Leader ID is required.");
      }

      if (item.Leader_Name.trim() === "") {
        leaderErrorMessages.push("Leader Name is required.");
      }

      if (leaderErrorMessages.length > 0) {
        leaderFormError[item.ID as any] = leaderErrorMessages;
      }
    });

    const managerFormError: { [key: number]: string[] } = {};
    managerList.forEach((item: any) => {
      const managerErrorMessages: string[] = [];

      if (item.Manager_ID.trim() === "") {
        managerErrorMessages.push("Manager ID is required.");
      }

      if (item.Manager_Name.trim() === "") {
        managerErrorMessages.push("Manager Name is required.");
      }

      if (managerErrorMessages.length > 0) {
        managerFormError[item.ID as any] = managerErrorMessages;
      }
    });

    if (Object.keys(managerFormError).length > 0) {
      errors.leaderForm = leaderFormError;
      errors.managerForm = managerFormError;
    }

    return errors;
  };
  // ADD MANAGER FD

  //EDIT MANAGER FD
  const getLeaderManagerList = async (UserID: string) => {
    try {
      const response = await UserApi.getLeaderManager(UserID);

      setLeaderList(response.data.data.leader);
      setManagerList(response.data.data.manager);
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (checkFunction === "add") {
      setManagerList([]);
    } else {
      const resultCategry =
        data.Category &&
        data.Category.split(",").length >= 1 &&
        data.Category.split(",").map((item: any) => {
          const trimmedItem = item.trim();
          return {
            label: trimmedItem,
            value: trimmedItem,
          };
        });
      formik.setFieldValue("Category", resultCategry);
      getLeaderManagerList(data.UserID);
    }
  }, [checkFunction]);
  //EDIT MANAGER FD

  return (
    <React.Fragment>
      <Modal
        alignModel="center"
        openModal={openModal}
        setOpenModal={setOpenModal}
        style={{ width: "800px" }}
      >
        <form onSubmit={formik.handleSubmit}>
          <ModalHeader setOpenModal={setOpenModal}>
            {checkFunction === "edit" ? "Edit User" : "Add User"}
          </ModalHeader>
          <ModalBody>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Input
                  label={"User ID"}
                  type="text"
                  name="UserID"
                  classNameLabel="mb-3"
                  value={formik.values.UserID}
                  onChange={(e: any) => onChangeUserID(e)}
                  helperText={
                    formik.errors.UserID && formik.touched.UserID
                      ? formik.errors.UserID
                      : null
                  }
                  readonly={checkFunction === "edit" ? true : false}
                />
              </div>
              <div>
                <Input
                  label={"Name"}
                  type="text"
                  name="Name"
                  classNameLabel="mb-3"
                  value={formik.values.Name}
                  onChange={formik.handleChange}
                  helperText={
                    formik.errors.Name && formik.touched.Name
                      ? formik.errors.Name
                      : null
                  }
                  readonly={true}
                />
              </div>
              <div>
                <Select
                  label={"Department"}
                  name="Department_ID"
                  options={getInfoDepartment}
                  classNameLabel="mb-3"
                  value={formik.values.Department_ID}
                  onChange={formik.handleChange}
                  helperText={
                    formik.errors.Department_ID && formik.touched.Department_ID
                      ? formik.errors.Department_ID
                      : null
                  }
                />
              </div>
              {formik.values.Department_ID ===
                "96b7d512-6227-4888-9234-b5c14ce07bd1" && (
                <div>
                  {/* <Select
                    label={"Category"}
                    name="Category"
                    options={USER_MANAGEMENT_CATEGORY_LIST}
                    classNameLabel="mb-3"
                    value={formik.values.Category}
                    onChange={formik.handleChange}
                    helperText={
                      formik.errors.Category && formik.touched.Category
                        ? formik.errors.Category
                        : null
                    }
                  /> */}
                  <SelectedMultiple
                    label={"Category"}
                    name="Category"
                    options={CATEGORY_MULTIPLE_LIST}
                    classNameLabel="text-[13px] mb-3"
                    value={formik.values.Category}
                    onChange={formik.handleChange}
                    helperText={
                      formik.errors.Category && formik.touched.Category
                        ? formik.errors.Category
                        : null
                    }
                  />
                </div>
              )}
              <div>
                <Select
                  label={"Permission"}
                  name="Permission_ID"
                  options={getInfoPermission}
                  classNameLabel="mb-3"
                  value={formik.values.Permission_ID}
                  onChange={formik.handleChange}
                  helperText={
                    formik.errors.Permission_ID && formik.touched.Permission_ID
                      ? formik.errors.Permission_ID
                      : null
                  }
                />
                <div className="inline-flex items-center mt-3">
                  <label className="flex items-center cursor-pointer relative">
                    <input
                      type="checkbox"
                      checked={
                        formik.values.IsAction
                          ? formik.values.IsAction
                          : ("" as any)
                      }
                      value={
                        formik.values.IsAction
                          ? formik.values.IsAction
                          : ("" as any)
                      }
                      onChange={formik.handleChange}
                      name="IsAction"
                      className="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border border-slate-300 checked:bg-slate-800 checked:border-slate-800"
                    />
                    <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-3.5 w-3.5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        stroke="currentColor"
                        strokeWidth="1"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        ></path>
                      </svg>
                    </span>
                  </label>
                  <label className="cursor-pointer ml-2 text-slate-600 dark:text-white text-sm">
                    Action (View, Add, Edit And Remove)
                  </label>
                </div>
              </div>
            </div>
            <div className="max-h-[500px] overflow-y-auto">
              {(formik.values.Department_ID === import.meta.env.VITE_FD ||
                formik.values.Department_ID === import.meta.env.VITE_LAB) && (
                <div>
                  <div className="flex flex-row justify-between items-center">
                    <Typography name={"Leader (ERP ID)"} />
                    <button
                      type="button"
                      className="flex gap-5 rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                      onClick={addLeader}
                    >
                      <AiOutlinePlusCircle size={20} />
                      <Typography name={"Add Leader"} />
                    </button>
                  </div>
                  <div className="max-h-[500px] overflow-y-auto flex flex-col gap-2 mt-3">
                    {leaderList.map(
                      (item: IUserLeader, indexLeader: number) => (
                        <div
                          className="flex flex-row gap-2 justify-between"
                          key={indexLeader}
                        >
                          <div className="w-11/12 grid grid-cols-2 gap-2">
                            <div className="flex flex-col gap-2">
                              <label className="block whitespace-nowrap text-sm font-medium">
                                Leader ID
                              </label>
                              <input
                                type="text"
                                autoComplete="off"
                                className="max-w-100 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:bg-[#1a2035] dark:text-white"
                                value={item.Leader_ID}
                                onChange={(e) =>
                                  handleLeaderIDChange(item.ID, e.target.value)
                                }
                              />
                              {validationErrors.leaderForm?.[
                                item.ID as any
                              ]?.some((msg) => msg.includes("Leader ID")) && (
                                <p className="text-red-500 text-sm">
                                  {validationErrors.leaderForm?.[
                                    item.ID as any
                                  ]?.find((msg) => msg.includes("Leader ID"))}
                                </p>
                              )}
                            </div>
                            <div className="flex flex-col gap-2">
                              <label className="block whitespace-nowrap text-sm font-medium">
                                Leader Name
                              </label>
                              <input
                                type="text"
                                autoComplete="off"
                                className="max-w-100 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:bg-[#1a2035] dark:text-white"
                                value={item.Leader_Name}
                                readOnly
                              />
                              {validationErrors.leaderForm?.[
                                item.ID as any
                              ]?.some((msg) => msg.includes("Leader Name")) && (
                                <p className="text-red-500 text-sm">
                                  {validationErrors.leaderForm?.[
                                    item.ID as any
                                  ]?.find((msg) => msg.includes("Leader Name"))}
                                </p>
                              )}
                            </div>
                          </div>
                          <button
                            type="button"
                            dir="rtl"
                            className="rounded-s-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                            onClick={() => removeLeader(item.ID)}
                          >
                            <FaRegTrashAlt size={20} />
                          </button>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}
              {(formik.values.Department_ID === import.meta.env.VITE_FD ||
                formik.values.Department_ID === import.meta.env.VITE_LAB) && (
                <div>
                  <div className="flex flex-row justify-between items-center mt-5">
                    <Typography name={"Manager (ERP ID)"} />
                    <button
                      type="button"
                      className="flex gap-2 rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                      onClick={addManager}
                    >
                      <AiOutlinePlusCircle size={20} />
                      <Typography name={"Add Manager"} />
                    </button>
                  </div>
                  <div className="max-h-[500px] overflow-y-auto flex flex-col gap-2 mt-3">
                    {managerList.map(
                      (item: IUserManager, indexManager: number) => (
                        <div
                          className="flex flex-row gap-2 justify-between"
                          key={indexManager}
                        >
                          <div className="w-11/12 grid grid-cols-2 gap-2">
                            <div className="flex flex-col gap-2">
                              <label className="block whitespace-nowrap text-sm font-medium">
                                Manager ID
                              </label>
                              <input
                                type="text"
                                autoComplete="off"
                                className="max-w-100 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:bg-[#1a2035] dark:text-white"
                                value={item.Manager_ID}
                                onChange={(e) =>
                                  handleManagerIDChange(item.ID, e.target.value)
                                }
                              />
                              {validationErrors.managerForm?.[
                                item.ID as any
                              ]?.some((msg) => msg.includes("Manager ID")) && (
                                <p className="text-red-500 text-sm">
                                  {validationErrors.managerForm?.[
                                    item.ID as any
                                  ]?.find((msg) => msg.includes("Manager ID"))}
                                </p>
                              )}
                            </div>
                            <div className="flex flex-col gap-2">
                              <label className="block whitespace-nowrap text-sm font-medium">
                                Manager Name
                              </label>
                              <input
                                type="text"
                                autoComplete="off"
                                className="max-w-100 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:bg-[#1a2035] dark:text-white"
                                value={item.Manager_Name}
                                readOnly
                              />
                              {validationErrors.managerForm?.[
                                item.ID as any
                              ]?.some((msg) =>
                                msg.includes("Manager Name")
                              ) && (
                                <p className="text-red-500 text-sm">
                                  {validationErrors.managerForm?.[
                                    item.ID as any
                                  ]?.find((msg) =>
                                    msg.includes("Manager Name")
                                  )}
                                </p>
                              )}
                            </div>
                          </div>
                          <button
                            type="button"
                            dir="rtl"
                            className="rounded-s-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                            onClick={() => removeManager(item.ID)}
                          >
                            <FaRegTrashAlt size={20} />
                          </button>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          </ModalBody>
          <ModalFooter setOpenModal={setOpenModal} />
        </form>
      </Modal>
    </React.Fragment>
  );
};

export default UserManagementForm;
