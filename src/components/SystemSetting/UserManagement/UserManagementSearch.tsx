import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { UserManagementSearchProps } from "../../../utils/props/UserManagement";
import UserApi from "../../../api/User/User";

import Input from "../../common/Input";
import Select from "../../common/Select";
import Button from "../../common/Button";
import { IUser } from "../../../interface/User";
import { MdKeyboardArrowRight, MdKeyboardArrowDown } from "react-icons/md";
import { CATEGORY_LIST } from "../../../utils/contanst/Common";
import { swalWithBootstrapButtons, Toast } from "../../../utils/helper/Toasts";

const UserManagementSearch = ({
  page,
  setUserData,
  setPage,
  activeSort,
  setIsLoading,
  refreshKey,
  setCheckFunction,
  modal,
  setModal,
  data,
  setRefreshKey,
}: UserManagementSearchProps) => {
  const [isSearch, setIsSearch] = useState(true);
  const [getInfoDepartment, setGetInfoDepartment] = useState([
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

  useEffect(() => {
    getDepartment();
  }, []);

  // SEARCH
  const formik = useFormik({
    initialValues: {
      UserID: "",
      Department_ID: "",
      Category_Name: "",
    },
    onSubmit: async (data) => {
      setIsLoading(true);

      try {
        const res = await UserApi.getUser(1, data, activeSort);

        if (res.data.status == 200) {
          setIsLoading(false);

          const transferData = res.data.data.user.map((item: IUser) => {
            return {
              ...item,
              Manager: item.Manager ? item.Manager.split(",").join("\n") : "",
            };
          });
          setUserData(transferData);
        }
      } catch (error: any) {
        console.log(error);
      }
    },
  });

  const fetchUserList = async () => {
    setIsLoading(true);
    const res = await UserApi.getUser(
      page,
      {
        UserID: formik.values.UserID,
        Department_ID: formik.values.Department_ID,
        Category_Name: formik.values.Category_Name,
      },
      activeSort
    );

    if (res.data.status == 200) {
      setIsLoading(false);

      const transferData = res.data.data.user.map((item: IUser) => {
        return {
          ...item,
          Manager: item.Manager ? item.Manager.split(",").join("\n") : "",
        };
      });

      if (page === 1) {
        setUserData(transferData);
      } else {
        setUserData((prev: any[]) => [...prev, ...transferData]);
      }
    }
  };

  useEffect(() => {
    fetchUserList();
  }, [page, activeSort, refreshKey]);

  useEffect(() => {
    setPage(1);
  }, [activeSort, refreshKey]);
  // SEARCH

  // ACTION
  const onAddUser = () => {
    setCheckFunction("add");
    setModal(!modal);
  };

  const onEditUser = async () => {
    if (Object.entries(data).length !== 0) {
      if (data.UserID === "30797") {
        return Toast.fire({
          icon: "error",
          title: "Please not modify for this account!",
        });
      }
      setCheckFunction("edit");
      setModal(!modal);
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a data in table!",
      });
    }
  };

  const onRemoveUser = () => {
    if (Object.entries(data).length !== 0) {
      if (data.UserID === "30797") {
        return Toast.fire({
          icon: "error",
          title: "Please not remove for this account!",
        });
      }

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
            const response = await UserApi.removeUser(data.UserID);

            if (response.data.status === 200) {
              swalWithBootstrapButtons.fire({
                title: "Delete",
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
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a data in table!",
      });
    }
  };
  // ACTION

  return (
    <div className="relative mb-5">
      <button
        type="button"
        className={
          "flex flex-row items-center text-[#659cf9] text-lg  subpixel-antialiased tracking-wider mb-3"
        }
        onClick={() => setIsSearch((prev: boolean) => !prev)}
      >
        Search
        {isSearch ? (
          <MdKeyboardArrowDown size={23} />
        ) : (
          <MdKeyboardArrowRight size={23} />
        )}
      </button>
      <form
        className={` ${
          isSearch ? "max-h-[1000px] mb-0" : "max-h-0"
        } transition-all duration-500 ease-in-out overflow-hidden grid grid-cols-10 lg:grid-cols-2 sm:grid-cols-1 gap-2`}
        onSubmit={formik.handleSubmit}
      >
        <div>
          <Input
            label={"User ID"}
            type="text"
            name="UserID"
            value={formik.values.UserID}
            onChange={formik.handleChange}
          />
        </div>
        <div>
          <Select
            label={"Department"}
            name="Department_ID"
            options={getInfoDepartment}
            value={formik.values.Department_ID}
            onChange={formik.handleChange}
            helperText={
              formik.errors.Department_ID && formik.touched.Department_ID
                ? formik.errors.Department_ID
                : null
            }
          />
        </div>
        {formik.values.Department_ID === import.meta.env.VITE_FD && (
          <div>
            <Select
              label={"Category Name"}
              name="Category_Name"
              options={CATEGORY_LIST}
              value={formik.values.Category_Name}
              onChange={formik.handleChange}
              helperText={
                formik.errors.Category_Name && formik.touched.Category_Name
                  ? formik.errors.Category_Name
                  : null
              }
            />
          </div>
        )}

        <div className="flex flex-row md:flex-row items-end md:items-start gap-2">
          <Button
            label={"Search"}
            type="submit"
            className="bg-[#3f83f8] hover:bg-[#3f83f8]/80 focus:ring-[#3f83f8]/60 whitespace-nowrap"
          />
          <Button
            label={"Add"}
            type="button"
            className="bg-[#3f83f8] hover:bg-[#3f83f8]/80 focus:ring-[#3f83f8]/60 whitespace-nowrap"
            onClick={onAddUser}
          />
          <Button
            label={"Edit"}
            type="button"
            className="bg-yellow-400  hover:bg-yellow-400/80 focus:ring-yellow-400/60"
            onClick={onEditUser}
          />
          <Button
            label={"Remove"}
            type="button"
            className="bg-red-500  hover:bg-red-500/90 focus:ring-red-400/60"
            onClick={onRemoveUser}
          />
        </div>
      </form>
    </div>
  );
};

export default UserManagementSearch;
