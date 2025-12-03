import { MailSettingFormProps } from "../../../utils/props/MailSetting";
import { MAIL_SETTING_MODULE } from "../../../utils/contanst/MailSetting";

import * as Yup from "yup";
import { useFormik } from "formik";

import Modal from "../../Modal/Modal";
import ModalHeader from "../../Modal/ModalHeader";
import ModalBody from "../../Modal/ModalBody";
import ModalFooter from "../../Modal/ModalFooter";
import Input from "../../common/Input";

import { Toast } from "../../../utils/helper/Toasts";
import Select from "../../common/Select";

import useDebouncedCallback from "../../../hook/useDebouncedCallback";
import MailSettingApi from "../../../api/MailSetting/MailSetting";

const MailSettingForm = ({
  data,
  setRefreshKey,
  openModal,
  setOpenModal,
  checkFunction,
}: MailSettingFormProps) => {
  let condition = {
    UserID: Yup.string().required("Please enter userid!"),
    Name: Yup.string().required("Please enter userid is exactly!"),
    Module: Yup.string().required("Please choose module!"),
  };

  let validationSchema = Yup.object().shape(condition);

  const formik = useFormik({
    initialValues: {
      UserID: checkFunction === "edit" ? data.UserID : "",
      Name: checkFunction === "edit" ? data.Name : "",
      Module: checkFunction === "edit" ? data.Module : "",
    },
    validationSchema,
    onSubmit: async (data) => {
      try {
        if (checkFunction === "add") {
          const response = await MailSettingApi.addMailSetting(data);

          if (response.status === 201) {
            Toast.fire({
              icon: "success",
              title: response.data.message,
            });
            setRefreshKey((oldKey: any) => oldKey + 1);
            setOpenModal(!openModal);
          }
        }
      } catch (error: any) {
        Toast.fire({
          icon: "error",
          title: error.response.data.message,
        });
      }
    },
  });

  // FETCH
  const onChangeUserID = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    formik.setFieldValue("UserID", value);
    debounceLog(value);
  };

  const debounceLog = useDebouncedCallback(async (value: string) => {
    try {
      if (value) {
        const response = await MailSettingApi.getInfoUserName({
          userid: value,
        });

        if (response.status === 201) {
          formik.setFieldValue("Name", response.data.data);
        } else {
          formik.setFieldValue("Name", "");
        }
      } else {
        formik.setFieldValue("Name", "");
      }
    } catch (error: any) {
      Toast.fire({
        icon: "error",
        title: error.response.data.message,
      });
    }
  }, 1000);
  // FETCH

  return (
    <Modal
      alignModel="center"
      openModal={openModal}
      setOpenModal={setOpenModal}
      style={{ width: "800px" }}
    >
      <form onSubmit={formik.handleSubmit}>
        <ModalHeader setOpenModal={setOpenModal}>
          {checkFunction === "edit" ? "Edit Mail Setting" : "Add Mail Setting"}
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
                label={"Module"}
                name="Module"
                options={MAIL_SETTING_MODULE}
                value={formik.values.Module}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Module && formik.touched.Module
                    ? formik.errors.Module
                    : null
                }
              />
            </div>
          </div>
        </ModalBody>
        <ModalFooter setOpenModal={setOpenModal} />
      </form>
    </Modal>
  );
};

export default MailSettingForm;
