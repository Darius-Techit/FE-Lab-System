import { useState } from "react";
import cuid from "cuid";
import Modal from "../../../../../../components/Modal/Modal";
import ModalBody from "../../../../../../components/Modal/ModalBody";
import ModalHeader from "../../../../../../components/Modal/ModalHeader";
import {
  IFGTChild,
  IFGTForm,
  IValidationErrors,
} from "../../../../../../interface/FGTForm";
import Button from "../../../../../../components/common/Button";
import { AiOutlinePlusCircle } from "react-icons/ai";
import Typography from "../../../../../../components/common/Typography";
import { FaRegTrashAlt } from "react-icons/fa";
import { Toast } from "../../../../../../utils/helper/Toasts";
import TestTypeApi from "../../../../../../api/TestType/TestType";
import { TestTypeData } from "../../../../../../interface/FGTForm";

type Props = {
  data: IFGTForm;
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
  const [formFGT, setFormFGT] = useState<IFGTForm | any>(
    checkFunction === "edit"
      ? data
      : {
          ID_Test_Type: cuid(),
          Test_Type: "",
          Method: "",
          Product_Level: "",
          Pairs_Quantity: 0,
          Method_List: [
            {
              id: cuid(),
              Method_Name: "",
              Foot_Direction: "",
              Quantity: 0,
            },
          ],
        }
  );

  const [validationErrors, setValidationErrors] = useState<IValidationErrors>(
    {}
  );

  const handleTestTypeChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setFormFGT((prev: any) => ({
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

  const handleMethodChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormFGT((prev: any) => ({
      ...prev,
      Method: event.target.value,
    }));
    // Clear title error if there's a value
    if (event.target.value.trim() !== "") {
      setValidationErrors((prev) => ({
        ...prev,
        Method: undefined,
      }));
    }
  };

  const handleProductLevelChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormFGT((prev: any) => ({
      ...prev,
      Product_Level: event.target.value,
    }));
    // Clear title error if there's a value
    if (event.target.value.trim() !== "") {
      setValidationErrors((prev) => ({
        ...prev,
        Product_Level: undefined,
      }));
    }
  };

  const handleQuantityPairChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormFGT((prev: any) => ({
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
    setFormFGT((prev: any) => ({
      ...prev,
      Method_List: prev.Method_List.map((test: any) =>
        test.id === id ? { ...test, Method_Name: value } : test
      ),
    }));
    // Clear quiz value error if there's a value
    setValidationErrors((prev) => ({
      ...prev,
      formFGT: {
        ...prev.formFGT,
        [id]:
          prev.formFGT?.[id as any]?.filter(
            (msg) => !msg.includes("Method Name")
          ) || [],
      },
    }));
  };

  const handlFootDirectionValueChange = (id: string, value: string) => {
    setFormFGT((prev: any) => ({
      ...prev,
      Method_List: prev.Method_List.map((test: any) =>
        test.id === id ? { ...test, Foot_Direction: value } : test
      ),
    }));
    // Clear quiz value error if there's a value
    setValidationErrors((prev) => ({
      ...prev,
      formFGT: {
        ...prev.formFGT,
        [id]:
          prev.formFGT?.[id as any]?.filter(
            (msg) => !msg.includes("Foot Direction")
          ) || [],
      },
    }));
  };

  const handlQuantityValueChange = (id: string, value: string) => {
    setFormFGT((prev: any) => ({
      ...prev,
      Method_List: prev.Method_List.map((test: any) =>
        test.id === id ? { ...test, Quantity: value } : test
      ),
    }));
    // Clear quiz value error if there's a value
    setValidationErrors((prev) => ({
      ...prev,
      formFGT: {
        ...prev.formFGT,
        [id]:
          prev.formFGT?.[id as any]?.filter(
            (msg) => !msg.includes("Quantity")
          ) || [],
      },
    }));
  };

  const validateTest = () => {
    const errors: IValidationErrors = {};

    if (formFGT.Test_Type.trim() === "") {
      errors.Test_Type = "Test Type is required.";
    }

    if (formFGT.Method.trim() === "") {
      errors.Method = "Method is required.";
    }

    if (
      ["Full Test", "Full Test (include FGT-75)"].includes(
        formFGT.Test_Type.trim()
      ) &&
      formFGT.Product_Level.trim() === ""
    ) {
      errors.Product_Level = "Product Level is required.";
    }

    if (formFGT.Pairs_Quantity === "") {
      errors.Pairs_Quantity = "Pairs Quantity is required.";
    }

    if (formFGT.Pairs_Quantity < 0) {
      errors.Pairs_Quantity = "Pairs Quantity is large than 0 or equal 0";
    }

    const formFGTErrors: { [key: number]: string[] } = {};

    formFGT.Method_List.forEach((testItem: any) => {
      const testErrorMessages: string[] = [];

      if (testItem.Method_Name.trim() === "") {
        testErrorMessages.push("Method Name is required.");
      }

      // if (testItem.Method_Name.trim() === "") {
      //   testErrorMessages.push("Foot Direction is required.");
      // }

      if (testItem.Quantity === "") {
        testErrorMessages.push("Quantity is required.");
      }

      if (testItem.Quantity < 0) {
        testErrorMessages.push("Quantity is large than 0 or equal 0.");
      }

      if (testErrorMessages.length > 0) {
        formFGTErrors[testItem.id as any] = testErrorMessages;
      }
    });

    if (Object.keys(formFGTErrors).length > 0) {
      errors.formFGT = formFGTErrors;
    }

    return errors;
  };

  const addTest = () => {
    const newTest: IFGTChild = {
      id: cuid(), // Use counter to generate unique IDs
      Method_Name: "",
      Foot_Direction: "",
      Quantity: 0,
    };
    setFormFGT((prev: any) => ({
      ...prev,
      Method_List: [...prev.Method_List, newTest],
    }));
  };

  const removeTest = (id: string) => {
    setFormFGT((prev: any) => {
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
        const response = await TestTypeApi.addTestTypeFGT(formFGT);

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
        const response = await TestTypeApi.editTestTypeFGT(formFGT);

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

      try {
      } catch (error: any) {
        console.log(error);
      }
    }
  };

  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModal}
        setOpenModal={setOpenModal}
        style={{ width: "1000px" }}
      >
        <ModalHeader setOpenModal={setOpenModal}>
          {checkFunction === "edit" ? "Edit FGT Test" : "Add FGT Test"}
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
          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col gap-2">
              <label className="block whitespace-nowrap text-sm font-medium">
                Test Type
              </label>
              <select
                value={formFGT.Test_Type}
                onChange={handleTestTypeChange}
                className="max-w-100 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:bg-[#1a2035] dark:text-white"
              >
                {TestTypeData.map((item, index) => (
                  <option key={index} value={item.value}>
                    {item.name}
                  </option>
                ))}
              </select>
              {validationErrors.Test_Type && (
                <p className="text-red-500 text-sm">
                  {validationErrors.Test_Type && "Please enter a test type!"}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <label className="block whitespace-nowrap text-sm font-medium">
                Method
              </label>
              <input
                type="text"
                autoComplete="off"
                value={formFGT.Method}
                onChange={handleMethodChange}
                className="max-w-100 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:bg-[#1a2035] dark:text-white"
              />
              {validationErrors.Method && (
                <p className="text-red-500 text-sm">
                  {validationErrors.Method && "Please enter a method!"}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <label className="block whitespace-nowrap text-sm font-medium">
                Product Level
              </label>
              <input
                type="text"
                autoComplete="off"
                value={formFGT.Product_Level}
                onChange={handleProductLevelChange}
                className="max-w-100 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:bg-[#1a2035] dark:text-white"
              />
              {validationErrors.Product_Level && (
                <p className="text-red-500 text-sm">
                  {validationErrors.Product_Level &&
                    "Please enter a product level!"}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <label className="block whitespace-nowrap text-sm font-medium">
                Pairs Quantity
              </label>
              <input
                type="number"
                autoComplete="off"
                value={formFGT.Pairs_Quantity}
                onChange={handleQuantityPairChange}
                className="max-w-100 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:bg-[#1a2035] dark:text-white"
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
          <div className="max-h-[500px] overflow-y-auto flex flex-col gap-2">
            {formFGT.Method_List.map((item: any, index: number) => (
              <div className="flex flex-row gap-2 justify-between" key={index}>
                <div className="w-11/12 grid grid-cols-3 gap-2">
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
                    {validationErrors.formFGT?.[item.id as any]?.some((msg) =>
                      msg.includes("Method Name")
                    ) && (
                      <p className="text-red-500 text-sm">
                        {validationErrors.formFGT[item.id as any].find((msg) =>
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
                    {validationErrors.formFGT?.[item.id as any]?.some((msg) =>
                      msg.includes("Foot Direction")
                    ) && (
                      <p className="text-red-500 text-sm">
                        {validationErrors.formFGT[item.id as any].find((msg) =>
                          msg.includes("Foot Direction")
                        ) && "Please enter a foot direction!"}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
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
                    {validationErrors.formFGT?.[item.id as any]?.some((msg) =>
                      msg.includes("Quantity is required")
                    ) && (
                      <p className="text-red-500 text-sm">
                        {validationErrors.formFGT[item.id as any].find((msg) =>
                          msg.includes("Quantity is required")
                        ) && "Please enter a quantity!"}
                      </p>
                    )}
                    {validationErrors.formFGT?.[item.id as any]?.some((msg) =>
                      msg.includes("Quantity is large than 0 or equal 0")
                    ) && (
                      <p className="text-red-500 text-sm">
                        {validationErrors.formFGT[item.id as any].find((msg) =>
                          msg.includes("Quantity is large than 0 or equal 0")
                        ) &&
                          "Please enter a quantity is large than 0 or equal 0!"}
                      </p>
                    )}
                  </div>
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
        <div className="flex gap-2 justify-end items-center p-4 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
          <Button
            label={"Save"}
            type="button"
            onClick={handleSubmit}
            className="bg-blue-500  hover:bg-blue-500 /80 focus:ring-blue-500/60"
          />

          <Button
            label={"Cancel"}
            type="button"
            onClick={() => setOpenModal(false)}
            className="bg-red-500  hover:bg-red-500/90 focus:ring-red-400/60"
          />
        </div>
      </Modal>
    </>
  );
};

export default Form;
