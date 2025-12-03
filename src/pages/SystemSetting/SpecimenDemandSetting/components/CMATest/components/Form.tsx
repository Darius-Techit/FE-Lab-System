import {
  ICMAChild,
  ICMAForm,
  IValidationErrorsCMA,
  TestTypeData,
} from "../../../../../../interface/CMAForm";
import cuid from "cuid";
import Modal from "../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../components/Modal/ModalBody";
import ModalFooter from "../../../../../../components/Modal/ModalFooter";
import Input from "../../../../../../components/common/Input";
import Select from "../../../../../../components/common/Select";
import TestTypeApi from "../../../../../../api/TestType/TestType";
import { Toast } from "../../../../../../utils/helper/Toasts";
import { useState } from "react";
import { FaRegTrashAlt } from "react-icons/fa";
import { AiOutlinePlusCircle } from "react-icons/ai";
import Typography from "../../../../../../components/common/Typography";

type Props = {
  data: ICMAForm;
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
}: Props) => {
  const [formCMA, setFormCMA] = useState<ICMAForm | any>(
    checkFunction === "edit"
      ? data
      : {
          ID_Test_Type: cuid(),
          Test_Type: "",
          Code: "",
          Pairs_Quantity: 0,
          Method_List: [
            {
              id: cuid(),
              Method_Name: "",
              Foot_Direction: "",
              // Quantity: 0,
            },
          ],
        }
  );

  const [validationErrors, setValidationErrors] =
    useState<IValidationErrorsCMA>({});

  const handleTestTypeChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setFormCMA((prev: any) => ({
      ...prev,
      Test_Type: event.target.value,
    }));
    // Clear title error if there's a value
    if (event.target.value.trim() !== "") {
      setValidationErrors((prev) => ({
        ...prev,
        Test_Type: undefined,
      }));
    }
  };

  const handleCodeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormCMA((prev: any) => ({
      ...prev,
      Code: event.target.value,
    }));
    // Clear title error if there's a value
    if (event.target.value !== "") {
      setValidationErrors((prev) => ({
        ...prev,
        Code: undefined,
      }));
    }
  };

  const handleQuantityPairChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormCMA((prev: any) => ({
      ...prev,
      Pairs_Quantity: event.target.value,
    }));
    // Clear title error if there's a value
    if (event.target.value !== "") {
      setValidationErrors((prev) => ({
        ...prev,
        Pairs_Quantity: undefined,
      }));
    }
  };

  const handleMethodNameValueChange = (id: string, value: string) => {
    setFormCMA((prev: any) => ({
      ...prev,
      Method_List: prev.Method_List.map((test: any) =>
        test.id === id ? { ...test, Method_Name: value } : test
      ),
    }));
    // Clear quiz value error if there's a value
    setValidationErrors((prev) => ({
      ...prev,
      formCMA: {
        ...prev.formCMA,
        [id]:
          prev.formCMA?.[id as any]?.filter(
            (msg) => !msg.includes("Method Name")
          ) || [],
      },
    }));
  };

  const handlFootDirectionValueChange = (id: string, value: string) => {
    setFormCMA((prev: any) => ({
      ...prev,
      Method_List: prev.Method_List.map((test: any) =>
        test.id === id ? { ...test, Foot_Direction: value } : test
      ),
    }));
  };

  const validateTest = () => {
    const errors: IValidationErrorsCMA = {};

    if (formCMA.Test_Type.trim() === "") {
      errors.Test_Type = "Test Type is required.";
    }

    if (formCMA.Code.trim() === "") {
      errors.Code = "Code is required.";
    }

    if (formCMA.Pairs_Quantity === "") {
      errors.Pairs_Quantity = "Pairs Quantity is required.";
    }

    if (formCMA.Pairs_Quantity < 0) {
      errors.Pairs_Quantity = "Pairs Quantity is large than 0 or equal 0";
    }

    const formCMAErrors: { [key: number]: string[] } = {};

    formCMA.Method_List.forEach((testItem: any) => {
      const testErrorMessages: string[] = [];

      if (testItem.Method_Name.trim() === "") {
        testErrorMessages.push("Method Name is required.");
      }

      // if (testItem.Foot_Direction.trim() === "") {
      //   testErrorMessages.push("Foot Direction is required.");
      // }

      // if (testItem.Quantity === "") {
      //   testErrorMessages.push("Quantity is required.");
      // }

      // if (testItem.Quantity < 0) {
      //   testErrorMessages.push("Quantity is large than 0 or equal 0.");
      // }

      if (testErrorMessages.length > 0) {
        formCMAErrors[testItem.id as any] = testErrorMessages;
      }
    });

    if (Object.keys(formCMAErrors).length > 0) {
      errors.formCMA = formCMAErrors;
    }

    return errors;
  };

  const addTest = () => {
    const newTest: ICMAChild = {
      id: cuid(), // Use counter to generate unique IDs
      Method_Name: "",
      Foot_Direction: "",
      // Quantity: 0,
    };
    setFormCMA((prev: any) => ({
      ...prev,
      Method_List: [...prev.Method_List, newTest],
    }));
  };

  const removeTest = (id: string) => {
    setFormCMA((prev: any) => {
      // Check if quizList has only one item
      if (prev.Method_List.length === 1) {
        Toast.fire({
          icon: "error",
          title: "Can't delete the last test!",
        });
        return prev; // Return the previous state without modification
      }

      return {
        ...prev,
        Method_List: prev.Method_List.filter((method: any) => method.id !== id),
      };
    });
  };

  const handleSubmit = async () => {
    const errors = validateTest();

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
    } else {
      if (checkFunction !== "edit") {
        const response = await TestTypeApi.addTestTypeCMA(formCMA);

        if (response.data.status === 200) {
          setOpenModal(!openModal);
          setRefreshKey((oldKey: any) => oldKey + 1);
          Toast.fire({
            icon: "success",
            title: response.data.message,
          });
        } else {
          Toast.fire({
            icon: "error",
            title: response.data.message,
          });
        }
      } else {
        const response = await TestTypeApi.editTestTypeCMA(formCMA);

        if (response.data.status === 200) {
          setOpenModal(!openModal);
          setRefreshKey((oldKey: any) => oldKey + 1);
          Toast.fire({
            icon: "success",
            title: response.data.message,
          });
        } else {
          Toast.fire({
            icon: "error",
            title: response.data.message,
          });
        }
      }
    }
  };

  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModal}
        setOpenModal={setOpenModal}
        style={{ width: "800px" }}
      >
        <ModalHeader setOpenModal={setOpenModal}>
          {checkFunction === "edit" ? "Edit CMA Test" : "Add CMA Test"}
        </ModalHeader>
        <ModalBody>
          <button
            type="button"
            className="flex gap-2 rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            onClick={addTest}
          >
            <AiOutlinePlusCircle size={20} />
            <Typography name={"Add Test"} />
          </button>
          <Input type="hidden" name="ID_Test_Type" />
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Select
                label={"Test Type"}
                name="Test_Type"
                options={TestTypeData}
                classNameLabel="mb-3"
                value={formCMA.Test_Type}
                onChange={handleTestTypeChange}
              />
              {validationErrors.Test_Type && (
                <p className="text-red-500 text-sm">
                  {validationErrors.Test_Type && "Please enter a test type!"}
                </p>
              )}
            </div>
            <div>
              <Input
                label={"Code"}
                type="text"
                name="Code"
                classNameLabel="mb-3"
                value={formCMA.Code}
                onChange={handleCodeChange}
              />
              {validationErrors.Code && (
                <p className="text-red-500 text-sm">
                  {validationErrors.Code && "Please enter a code!"}
                </p>
              )}
            </div>
            <div>
              <Input
                label={"Pairs Quantity"}
                type="text"
                name="Pairs_Quantity"
                classNameLabel="mb-3"
                value={formCMA.Pairs_Quantity}
                onChange={handleQuantityPairChange}
              />
              {validationErrors.Pairs_Quantity && (
                <>
                  {validationErrors.Pairs_Quantity ===
                    "Pairs Quantity is required." && (
                    <p className="text-red-500 text-sm">
                      Please enter the number of pairs!{" "}
                    </p>
                  )}

                  {validationErrors.Pairs_Quantity ===
                    "Pairs Quantity is large than 0 or equal 0" && (
                    <p className="text-red-500 text-sm">
                      Pairs Quantity is large than 0 or equal 0
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
          <div className="max-h-[450px] overflow-y-auto flex flex-col gap-2">
            {formCMA.Method_List.map((item: any, index: number) => (
              <div className="flex flex-row gap-2 justify-between" key={index}>
                <div className="w-11/12 grid grid-cols-2 gap-2">
                  <div className="flex flex-col gap-2">
                    <label className="block whitespace-nowrap text-sm font-medium">
                      Method Name
                    </label>
                    <input
                      type="text"
                      autoComplete="off"
                      className="max-w-100 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:bg-[#1a2035] dark:text-white"
                      value={item.Method_Name}
                      onChange={(e) =>
                        handleMethodNameValueChange(item.id, e.target.value)
                      }
                    />
                    {validationErrors.formCMA?.[item.id as any]?.some((msg) =>
                      msg.includes("Method Name")
                    ) && (
                      <p className="text-red-500 text-sm">
                        {validationErrors.formCMA[item.id as any].find((msg) =>
                          msg.includes("Method Name")
                        ) && "Please enter a method name!"}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="block whitespace-nowrap text-sm font-medium">
                      Foot Direction
                    </label>
                    <input
                      type="text"
                      autoComplete="off"
                      className="max-w-100 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:bg-[#1a2035] dark:text-white"
                      value={item.Foot_Direction}
                      onChange={(e) =>
                        handlFootDirectionValueChange(item.id, e.target.value)
                      }
                    />
                    {/* {validationErrors.formCMA?.[item.id as any]?.some((msg) =>
                      msg.includes("Foot Direction")
                    ) && (
                      <p className="text-red-500 text-sm">
                        {validationErrors.formCMA[item.id as any].find((msg) =>
                          msg.includes("Foot Direction")
                        ) && "Please enter a foot direction!"}
                      </p>
                    )} */}
                  </div>
                  {/* <div className="flex flex-col gap-2">
                    <label className="block whitespace-nowrap text-sm font-medium">
                      Quantity
                    </label>
                    <input
                      type="number"
                      autoComplete="off"
                      className="max-w-100 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:bg-[#1a2035] dark:text-white"
                      value={item.Quantity}
                      onChange={(e) =>
                        handlQuantityValueChange(item.id, e.target.value)
                      }
                    />
                    {validationErrors.formCMA?.[item.id as any]?.some((msg) =>
                      msg.includes("Quantity is required")
                    ) && (
                      <p className="text-red-500 text-sm">
                        {validationErrors.formCMA[item.id as any].find((msg) =>
                          msg.includes("Quantity is required")
                        ) && "Please enter a quantity!"}
                      </p>
                    )}
                    {validationErrors.formCMA?.[item.id as any]?.some((msg) =>
                      msg.includes("Quantity is large than 0 or equal 0")
                    ) && (
                      <p className="text-red-500 text-sm">
                        {validationErrors.formCMA[item.id as any].find((msg) =>
                          msg.includes("Quantity is large than 0 or equal 0")
                        ) &&
                          "Please enter a quantity is large than 0 or equal 0!"}
                      </p>
                    )}
                  </div> */}
                </div>
                <button
                  type="button"
                  dir="rtl"
                  className="rounded-s-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                  onClick={() => removeTest(item.id)}
                >
                  <FaRegTrashAlt size={20} />
                </button>
              </div>
            ))}
          </div>
        </ModalBody>
        <ModalFooter setOpenModal={setOpenModal} handleSubmit={handleSubmit} />
      </Modal>
    </>
  );
};

export default Form;
