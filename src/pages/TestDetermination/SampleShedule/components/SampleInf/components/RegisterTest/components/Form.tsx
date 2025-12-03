import * as Yup from "yup";
import { useFormik } from "formik";

import {
  FormTypeData,
  IRegisterTest,
  SizeData,
  StageData,
} from "../../../../../../../../interface/RegisterTest";
import Modal from "../../../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../../../components/Modal/ModalBody";
import ModalFooter from "../../../../../../../../components/Modal/ModalFooter";
import Input from "../../../../../../../../components/common/Input";
import Select from "../../../../../../../../components/common/Select";
import cuid from "cuid";
import { useEffect, useState } from "react";
import RegisterTestApi from "../../../../../../../../api/RegisterTest/RegisterTest";
import { ISampleInf } from "../../../../../../../../interface/SampleShedule";
import { Toast } from "../../../../../../../../utils/helper/Toasts";
import Typography from "../../../../../../../../components/common/Typography";
import CheckBox from "../../../../../../../../components/common/CheckBox";
import Radio from "../../../../../../../../components/common/Radio";
import TextArea from "../../../../../../../../components/common/TextArea";
import { useAppSelector } from "../../../../../../../../hook/useAppSelector";
import { RootState } from "../../../../../../../../store";
import {
  Additional_Treatment,
  checkTestResultDataCT09,
  Forefoot_Construction,
  ICT09TestResult,
  Main_Upper_Material,
} from "../../../../../../../../interface/CT09TestResult";
import SelectedMultipleCT09 from "../../../../../../../../components/common/SelectedMultipleCT09";

type Props = {
  data: ISampleInf;
  registerTestData: IRegisterTest;
  setRefreshKey: (item: any) => void;
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  checkFunction: string | null;
};

const Form = ({
  data,
  setRefreshKey,
  openModal,
  setOpenModal,
  checkFunction,
  registerTestData,
}: Props) => {
  const { user } = useAppSelector((state: RootState) => state.authState);
  const [testTypeData, setTestTypeData] = useState([]);
  const [colorTestData, setColorTestData] = useState<any>([]);
  const [durabilityTestData, setDurabilityTestData] = useState<any>([]);
  const [CT09TestMethodData, setCT09TestMethodData] = useState<any>([]);
  const [getTestResultCT09Data, setGetTestResultCT09Data] = useState<
    ICT09TestResult[]
  >([]);
  const validationSchema = Yup.object().shape({
    Stage: Yup.string().required("Please enter stage!"),
    Form_Type: Yup.string().required("Please enter form type!"),
    ID_Test_Type: Yup.string().required("Please enter test type!"),
    Size: Yup.string().required("Please enter size!"),
    Main_Upper_Material: Yup.string().when("Form_Type", {
      is: "CT09",
      then: (schema) => schema.required("Please selected value!"),
      otherwise: (schema) => schema.notRequired(),
    }),

    Forefoot_Construction: Yup.string().when("Form_Type", {
      is: "CT09",
      then: (schema) => schema.required("Please selected value!"),
      otherwise: (schema) => schema.notRequired(),
    }),

    Additional_Treatment: Yup.array()
      .of(
        Yup.object().shape({
          label: Yup.string(),
          value: Yup.string(),
        })
      )
      .when("Form_Type", {
        is: "CT09",
        then: (schema) => schema.min(1, "Please selected value!"),
        otherwise: (schema) => schema.notRequired(),
      }),
  });
  const formik = useFormik({
    initialValues: {
      ID_Register_Test:
        checkFunction === "edit" ? registerTestData.ID_Register_Test : cuid(),
      Season: checkFunction === "edit" ? registerTestData.Season : data.Season,
      Article:
        checkFunction === "edit" ? registerTestData.Article : data.Article,
      Lab_No: checkFunction === "edit" ? registerTestData.Lab_No : "",
      Product_Level:
        checkFunction === "edit"
          ? registerTestData.Product_Level
          : data.Product_Level,
      Stage: checkFunction === "edit" ? registerTestData.Stage : "",
      Construction_Type: data.Construction_Type,
      Main_Sub: data.Main_Sub,
      Category: data.Category,
      Division: data.Division,
      Form_Type: checkFunction === "edit" ? registerTestData.Form_Type : "",
      Size: checkFunction === "edit" ? registerTestData.Size : "",
      ID_Test_Type: checkFunction === "edit" ? "" : "",
      Buffer_Rate: checkFunction === "edit" ? registerTestData.Buffer_Rate : "",
      Test_Method_Special: {
        "FGT-01": false,
        "FGT-04": false,
        "FGT-22": false,
        "FGT-64": false,
        "FGT-02": false,
        "FGT-08": false,
        "FGT-13": false,
        "FGT-28": false,
        "FGT-13+14": false,
        "FGT-14": false,
        "FGT-30A": false,
        "FGT-30B": false,
        "FGT-46": false,
        "FGT-53": false,
        "FGT-75": false,
        "FGT-78": false,
        "FGT-79": false,
        "FGT-81": false,
        "FGT-99": false,
      },
      FD_Comment: "",
      Main_Upper_Material: Main_Upper_Material[0].value,
      Forefoot_Construction: Forefoot_Construction[0].value,
      Additional_Treatment: [],
    } as any,
    validationSchema,
    onSubmit: async (data) => {
      console.log(data)
      if (checkFunction === "edit") {
        try {
          const response = await RegisterTestApi.editRegisterTest({
            ...data,
            Method_List: getTestResultCT09Data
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
          const response = await RegisterTestApi.addRegisterTest({
            ...data,
            Method_List: getTestResultCT09Data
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
    },
  });

  const getFormType = async ({
    Product_Level,
    Form_Type,
    Category,
    Construction_Type,
    Size,
    Main_Sub,
    Division,
    Dev_Type,
  }: {
    Product_Level: string;
    Form_Type: string;
    Category: string;
    Construction_Type: string;
    Size: string;
    Main_Sub: string;
    Division: string;
    Dev_Type: string;
  }) => {
    try {
      const response = await RegisterTestApi.getTestType({
        Form_Type,
        Construction_Type,
        Category,
        Product_Level,
        Size,
        Main_Sub,
        Division,
        Dev_Type,
      });
      if (response.data.status === 200) {
        const transferData = response.data.data.map((item: any) => {
          return {
            name: item.Test_Type,
            value: item.ID_Test_Type,
          };
        });

        setTestTypeData(transferData);
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  const getTestMethod = async (formType: string) => {
    try {
      const response = await RegisterTestApi.getRegisterTestTestMethod({
        Form_Type: formType,
      });

      if (response.data.status === 200) {
        const transferColorTestData = response.data.data.colorTest.map(
          (item: any) => {
            return {
              name: item.Method_Name,
              value: item.Method_Name,
            };
          }
        );

        const transferDurabilityTestData =
          response.data.data.durabilityTest.map((item: any) => {
            return {
              name: item.Method_Name,
              value: item.Method_Name,
            };
          });

        setColorTestData(transferColorTestData);
        setDurabilityTestData(transferDurabilityTestData);
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    getTestMethod(formik.values.Form_Type);
  }, [formik.values.Form_Type]);

  useEffect(() => {
    if (checkFunction === "edit") {
      if (registerTestData.Lab_No.split("RT").length === 2) {
        setOpenModal(false);
        Toast.fire({
          icon: "error",
          title: "Data cann't modify!",
        });
      }
      getFormType({
        Product_Level: registerTestData.Product_Level,
        Form_Type: registerTestData.Form_Type,
        Category: registerTestData.Category,
        Construction_Type: registerTestData.Construction_Type,
        Size: registerTestData.Size,
        Main_Sub: registerTestData.Main_Sub,
        Division: registerTestData.Division,
        Dev_Type: registerTestData.Dev_Type,
      });

      if (registerTestData.Form_Type === "CT09") {
        getTestResultCT09();
      }

      if (
        registerTestData.Form_Type === "FGT" &&
        ["Retest", "Optional Test", "Full Test - Pass First", "Color Test - Pass First", "Optional Test - Pass First"].includes(
          registerTestData.Test_Type
        )
      ) {
        getRegiterTestTestTypeMethodForFGT(
          registerTestData.ID_Register_Test,
          registerTestData.Lab_No
        );
      }
    }
  }, [checkFunction]);

  const getTestResultCT09 = async () => {
    try {
      const response = await RegisterTestApi.getTestResultCT09(
        registerTestData
      );

      if (response.data.status === 200) {
        const transform_Additional_Treatment = response.data.data.registerTest
          .Additional_Treatment
          ? response.data.data.registerTest.Additional_Treatment.split(",")
            .map((item: any) => item.trim())
            .filter((item: any) => item)
            .map((item: any) => ({ label: item, value: item }))
          : [];
        formik.setFieldValue("Main_Upper_Material", response.data.data.registerTest.Main_Upper_Material);
        formik.setFieldValue("Forefoot_Construction", response.data.data.registerTest.Forefoot_Construction);
        formik.setFieldValue("Additional_Treatment", transform_Additional_Treatment);
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  const getRegiterTestTestTypeMethodForFGT = async (
    idRegiterTest: string,
    labNo: string
  ) => {
    try {
      const response = await RegisterTestApi.getRegiterTestTestTypeMethodForFGT(
        { ID_Register_Test: idRegiterTest, Lab_No: labNo }
      );

      if (response.data.status === 200) {
        response.data.data.forEach((item: any) => {
          formik.setFieldValue(`Test_Method_Special.${item.Method_Name}`, true);
        });
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (formik.values.Form_Type === "CT09") {
      const testResultData = checkTestResultDataCT09(
        data.Product_Level ? data.Product_Level : registerTestData.Product_Level,
        formik.values.Main_Upper_Material,
        formik.values.Forefoot_Construction,
        formik.values.Additional_Treatment
      );
      setCT09TestMethodData(testResultData);
      if (testResultData) {
        setGetTestResultCT09Data(
          testResultData.map((item) => ({
            ...item,
            Result: "",
            Weak_Points: "",
          }))
        );
      }
    }
  }, [
    formik.values.Main_Upper_Material,
    formik.values.Forefoot_Construction,
    formik.values.Additional_Treatment,
  ]);

  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModal}
        setOpenModal={setOpenModal}
        style={
          formik.values.Form_Type === "CMA" &&
            ["Retest", "Optional Test", "Full Test - Pass First", "Color Test - Pass First", "Optional Test - Pass First"].includes(
              formik.values.ID_Test_Type
            )
            ? { width: "1000px" }
            : formik.values.Form_Type === "CT09"
              ? { width: "950px" }
              :
              { width: "800px" }
        }
      >
        <form onSubmit={formik.handleSubmit}>
          <ModalHeader setOpenModal={setOpenModal}>
            {checkFunction === "edit"
              ? "Edit Register Test"
              : "Add Register Test"}
          </ModalHeader>
          <ModalBody>
            <Input type="hidden" name="ID_Register_Test" />
            <Input type="hidden" name="Season" />
            <Input type="hidden" name="Article" />
            <Input type="hidden" name="Product_Level" />
            <div className="grid grid-cols-2 gap-2 !-mt-5">
              <div>
                <Select
                  label={"Stage"}
                  name="Stage"
                  options={StageData}
                  classNameLabel="mb-3"
                  value={formik.values.Stage}
                  onChange={formik.handleChange}
                  helperText={
                    formik.errors.Stage && formik.touched.Stage
                      ? formik.errors.Stage
                      : null
                  }
                  readOnly={checkFunction === "edit" && true}
                />
              </div>
              <div>
                <Select
                  label={"Form Type"}
                  name="Form_Type"
                  options={FormTypeData}
                  classNameLabel="mb-3"
                  value={formik.values.Form_Type}
                  onChange={(e) => {
                    formik.setFieldValue("Form_Type", e.target.value);
                    formik.setFieldValue("ID_Test_Type", "");
                    formik.setFieldValue(
                      "Main_Upper_Material",
                      Main_Upper_Material[0].value
                    );
                    formik.setFieldValue(
                      "Forefoot_Construction",
                      Forefoot_Construction[0].value
                    );
                    formik.setFieldValue("Additional_Treatment", []);
                    getFormType({
                      Product_Level: data.Product_Level,
                      Form_Type: e.target.value,
                      Category: data.Category,
                      Construction_Type: data.Construction_Type,
                      Size: formik.values.Size,
                      Main_Sub: data.Main_Sub,
                      Division: data.Division,
                      Dev_Type: data.Dev_Type,
                    });
                  }}
                  helperText={
                    formik.errors.Form_Type && formik.touched.Form_Type
                      ? formik.errors.Form_Type
                      : null
                  }
                  readOnly={checkFunction === "edit" && true}
                />
              </div>
              <div>
                <Select
                  label={"Size"}
                  name="Size"
                  options={SizeData}
                  classNameLabel="mb-3"
                  value={formik.values.Size}
                  // onChange={formik.handleChange}
                  onChange={(e) => {
                    formik.setFieldValue("Size", e.target.value);
                    getFormType({
                      Product_Level: data.Product_Level,
                      Form_Type: formik.values.Form_Type,
                      Category: data.Category,
                      Construction_Type: data.Construction_Type,
                      Size: e.target.value,
                      Main_Sub: data.Main_Sub,
                      Division: data.Division,
                      Dev_Type: data.Dev_Type,
                    });
                  }}
                  helperText={
                    formik.errors.Size && formik.touched.Size
                      ? formik.errors.Size
                      : null
                  }
                />
              </div>
              <div>
                <Select
                  label={"Test Type"}
                  name="ID_Test_Type"
                  options={testTypeData}
                  classNameLabel="mb-3"
                  value={formik.values.ID_Test_Type}
                  onChange={formik.handleChange}
                  helperText={
                    formik.errors.ID_Test_Type && formik.touched.ID_Test_Type
                      ? formik.errors.ID_Test_Type
                      : null
                  }
                />
              </div>
              {["CT09"].includes(formik.values.Form_Type) && (
                <>
                  <div>
                    <Select
                      label={"Main Upper Material"}
                      name="Main_Upper_Material"
                      options={Main_Upper_Material}
                      value={formik.values.Main_Upper_Material}
                      onChange={(e: any) =>
                        formik.setFieldValue(
                          "Main_Upper_Material",
                          e.target?.value || e
                        )
                      }
                      classNameLabel="mb-3"
                      helperText={
                        formik.errors.Main_Upper_Material &&
                          formik.touched.Main_Upper_Material
                          ? formik.errors.Main_Upper_Material
                          : null
                      }
                      readOnly={checkFunction === "edit" && true}
                    />
                  </div>
                  <div>
                    <Select
                      label={"Forefoot Construction"}
                      name="Forefoot_Construction"
                      options={Forefoot_Construction}
                      value={formik.values.Forefoot_Construction}
                      onChange={(e: any) =>
                        formik.setFieldValue(
                          "Forefoot_Construction",
                          e.target?.value || e
                        )
                      }
                      classNameLabel="mb-3"
                      helperText={
                        formik.errors.Forefoot_Construction &&
                          formik.touched.Forefoot_Construction
                          ? formik.errors.Forefoot_Construction
                          : null
                      }
                      readOnly={checkFunction === "edit" && true}
                    />
                  </div>
                  <div>
                    <SelectedMultipleCT09
                      label={"Additional Treatment"}
                      name="Additional_Treatment"
                      placeholder="Please select"
                      options={Additional_Treatment}
                      value={formik.values.Additional_Treatment}
                      onChange={(e: any) =>
                        formik.setFieldValue(
                          "Additional_Treatment",
                          e.target?.value || e
                        )
                      }
                      checkNoAll={true}
                      menuPortalTarget={document.body}
                      menuPosition="absolute"
                      menuPlacement="auto"
                      classNameLabel=" !text-[12px] w-28"
                      helperText={
                        formik.errors.Additional_Treatment &&
                          formik.touched.Additional_Treatment
                          ? formik.errors.Additional_Treatment
                          : null
                      }
                      disabled={checkFunction === "edit" && true}
                    />
                  </div>
                </>
              )}
            </div>

            {["Retest", "Optional Test", "Full Test - Pass First", "Color Test - Pass First", "Optional Test - Pass First"].includes(
              formik.values.ID_Test_Type
            ) &&
              ["FGT", "CMA"].includes(formik.values.Form_Type) && (
                <div>
                  <Typography
                    name={
                      formik.values.Form_Type === "FGT"
                        ? "FGT Test Method"
                        : formik.values.Form_Type === "CMA"
                          ? "CMA Test Method"
                          : ""
                    }
                    className="text-sm mb-2"
                  />
                  <div className="grid grid-cols-4 gap-2 bg-[#f9fafb] box-border p-5 rounded-lg">
                    {["FGT", "CMA"].includes(formik.values.Form_Type) && (
                      <>
                        {["Optional Test", "Optional Test - Pass First"].includes(
                          formik.values.ID_Test_Type
                        ) && (
                            <div>
                              <Typography
                                name={"BUFFER RATE"}
                                className="text-sm mb-3"
                              />
                              <div className="grid grid-cols-1 gap-3">
                                {["100", "200", "300"].map((option) => (
                                  <div className="mb-1" key={option}>
                                    <Radio
                                      label={
                                        option === "Test to fail"
                                          ? option
                                          : `${option}%`
                                      }
                                      type="radio"
                                      name="Buffer_Rate"
                                      value={option}
                                      onChange={formik.handleChange}
                                      checked={
                                        formik.values.Buffer_Rate === option
                                      }
                                      classNameCustomRadio={"!rounded-xl"}
                                      classNameLabel="text-[14px] "
                                    />
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                        <div>
                          <Typography
                            name={"COLOR TEST"}
                            className="text-sm mb-3"
                          />
                          <div className="grid grid-cols-1 gap-3">
                            {colorTestData.map(
                              (
                                item: { name: string; value: string },
                                index: number
                              ) => (
                                <CheckBox
                                  key={index}
                                  label={item.name}
                                  type="checkbox"
                                  name={`Test_Method_Special[${item.value}]`} // Updated name for proper Formik handling
                                  value={
                                    formik.values.Test_Method_Special[
                                    item.value
                                    ] ?? false
                                  }
                                  onChange={formik.handleChange}
                                  classNameLabel={
                                    "text-[14px] !whitespace-normal !break-words"
                                  }
                                />
                              )
                            )}
                          </div>
                        </div>
                        <div className="col-span-2">
                          <Typography
                            name={"DURABILITY TEST"}
                            className="text-sm mb-3"
                          />
                          <div className="grid grid-cols-2 gap-3">
                            {durabilityTestData.map(
                              (
                                item: { name: string; value: string },
                                index: number
                              ) => (
                                <CheckBox
                                  key={index}
                                  label={item.name}
                                  type="checkbox"
                                  name={`Test_Method_Special[${item.value}]`}
                                  value={
                                    formik.values.Test_Method_Special[
                                    item.value
                                    ] ?? false
                                  }
                                  onChange={formik.handleChange}
                                  classNameLabel={
                                    "text-[14px] !whitespace-normal !break-words"
                                  }
                                />
                              )
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}
            {["CT09"].includes(formik.values.Form_Type) && (
              <div className="!mt-2">
                <Typography
                  name={"CT09 Test Method"}
                  className="text-sm mb-2"
                />
                <div className="grid grid-cols-7 gap-2 px-5">
                  {CT09TestMethodData.map((item: any, index: number) => (
                    <div
                      key={index}
                      className="
                          flex items-center justify-center 
                          bg-gray-50 border border-gray-200 
                          rounded-xl py-2 text-[12px] 
                          shadow-sm hover:shadow-md transition-all
                          hover:bg-white 
                        "
                    >
                      {item.ID_Code}
                    </div>
                  ))}
                </div>
                {["Retest", "Optional Test", "Full Test - Pass First", "Color Test - Pass First", "Optional Test - Pass First"].includes(
                  formik.values.ID_Test_Type
                ) &&
                  ["FGT", "CMA", "CT09"].includes(formik.values.Form_Type) && (
                    <div>
                      <Typography
                        name={
                          formik.values.Form_Type === "FGT"
                            ? "FGT Test Method"
                            : formik.values.Form_Type === "CMA"
                              ? "CMA Test Method"
                              : ""
                        }
                        className="text-sm mb-3"
                      />
                      <div className="grid grid-cols-6 gap-2 bg-[#f9fafb] box-border  py-2 rounded-lg">
                        {["CT09"].includes(formik.values.Form_Type) && (
                          <>
                            <div className="col-span-2">
                              <Typography
                                name={"COLOR TEST"}
                                className="text-sm mb-3"
                              />
                              <div className="grid grid-cols-2 gap-2 px-5">
                                {colorTestData.map(
                                  (
                                    item: { name: string; value: string },
                                    index: number
                                  ) => (
                                    <CheckBox
                                      key={index}
                                      label={item.name}
                                      type="checkbox"
                                      name={`Test_Method_Special[${item.value}]`} // Updated name for proper Formik handling
                                      value={
                                        formik.values.Test_Method_Special[
                                        item.value
                                        ] ?? false
                                      }
                                      onChange={formik.handleChange}
                                      classNameLabel={
                                        "text-[14px] !whitespace-normal !break-words"
                                      }
                                    />
                                  )
                                )}
                              </div>
                            </div>
                            <div className="col-span-4">
                              <Typography
                                name={"DURABILITY TEST"}
                                className="text-sm mb-3"
                              />
                              <div className="grid grid-cols-3 gap-2 px-5">
                                {durabilityTestData.map(
                                  (
                                    item: { name: string; value: string },
                                    index: number
                                  ) => (
                                    <CheckBox
                                      key={index}
                                      label={item.name}
                                      type="checkbox"
                                      name={`Test_Method_Special[${item.value}]`}
                                      value={
                                        formik.values.Test_Method_Special[
                                        item.value
                                        ] ?? false
                                      }
                                      onChange={formik.handleChange}
                                      classNameLabel={
                                        "text-[14px] !whitespace-normal !break-words"
                                      }
                                    />
                                  )
                                )}
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  )}
              </div>
            )}

            {(user.department === import.meta.env.VITE_FD ||
              user.department === import.meta.env.VITE_IT) &&
              user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
                <div>
                  <TextArea
                    label="FD Comment"
                    name="FD_Comment"
                    rows={2}
                    value={formik.values.FD_Comment}
                    onChange={formik.handleChange}
                  />
                </div>
              )}
          </ModalBody>
          <ModalFooter setOpenModal={setOpenModal} />
        </form>
      </Modal>
    </>
  );
};

export default Form;
