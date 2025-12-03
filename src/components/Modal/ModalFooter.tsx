import Button from "../common/Button";

type Props = {
  setOpenModal: (open: boolean) => void;
  handleSubmit?: () => void;
};

const ModalFooter = ({ setOpenModal, handleSubmit }: Props) => {
  return (
    <div className="flex gap-2 justify-end items-center p-4 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
      <button
        type="submit"
        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        onClick={handleSubmit}
      >
        Save
      </button>
      <Button
        label={"Cancel"}
        type="button"
        onClick={() => setOpenModal(false)}
        className="bg-red-500  hover:bg-red-500/90 focus:ring-red-400/60"
      />
    </div>
  );
};

export default ModalFooter;
