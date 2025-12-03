import Modal from "../../../../../../../../../../components/Modal/Modal";
import ModalBody from "../../../../../../../../../../components/Modal/ModalBody";
import ModalHeader from "../../../../../../../../../../components/Modal/ModalHeader";

type Props = {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  nameFile: string;
};

const ShowAttachmentFile = ({ openModal, setOpenModal, nameFile }: Props) => {
  return (
    <Modal
      openModal={openModal}
      setOpenModal={setOpenModal}
      alignModel={"center"}
      classNameWidth={"w-[1200px]"}
    >
      <ModalHeader setOpenModal={setOpenModal}>
        SHOW ATTACHMENT FILE
      </ModalHeader>
      <ModalBody>
        {nameFile.split(".")[1] === "pdf" ? (
          <iframe
            src={`${
              import.meta.env.VITE_URLS
            }file-url/get-attachment-file-report-result?Attachment=${nameFile}#toolbar=0&zoom=100`}
            className="w-full h-[500px] border-none"
          />
        ) : (
          <div>
            <img
              src={`${
                import.meta.env.VITE_URLS
              }file-url/get-attachment-file-report-result?Attachment=${nameFile}`}
              alt={nameFile}
              className="w-full h-[500px] object-contain block m-auto"
            />
          </div>
        )}
      </ModalBody>
    </Modal>
  );
};

export default ShowAttachmentFile;
