import { useEffect, useState } from "react";
import { IRegisterTest } from "../../../../../../../../../interface/RegisterTest";

import Modal from "../../../../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../../../../components/Modal/ModalBody";

type Props = {
  registerTestData: IRegisterTest;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
};

const ShowAttachment = ({
  registerTestData,
  getNameColumn,
  setGetNameColumn,
}: Props) => {
  const [openModalShowAttachment, setOpenModalShowAttachment] = useState(false);

  useEffect(() => {
    if (
      getNameColumn === "Attachment_Name" &&
      registerTestData.Attachment !== null
    ) {
      setOpenModalShowAttachment(true);
    } else {
      setOpenModalShowAttachment(false);
      setGetNameColumn("");
    }
  }, [getNameColumn]);

  useEffect(() => {
    if (!openModalShowAttachment) {
      setGetNameColumn("");
    }
  }, [openModalShowAttachment]);

  return (
    <Modal
      alignModel="center"
      openModal={openModalShowAttachment}
      setOpenModal={setOpenModalShowAttachment}
      style={{ width: "850px" }}
    >
      <ModalHeader setOpenModal={setOpenModalShowAttachment}>
        Attachment File
      </ModalHeader>
      <ModalBody>
        {registerTestData.Attachment && (
          <>
            {registerTestData.Attachment.endsWith(".pdf") ? (
              <iframe
                src={`${
                  import.meta.env.VITE_URLS
                }file-url/get-register-test-attachment?Attachment=${
                  registerTestData.Attachment
                }#toolbar=0&zoom=50`}
                className="w-full h-[500px] border-none"
                title="PDF Attachment"
              />
            ) : (
              <div>
                <img
                  src={`${
                    import.meta.env.VITE_URLS
                  }file-url/get-register-test-attachment?Attachment=${
                    registerTestData.Attachment
                  }`}
                  alt={registerTestData.Attachment}
                  className="w-[500px] h-[500px] object-cover block m-auto"
                />
              </div>
            )}
          </>
        )}
      </ModalBody>
    </Modal>
  );
};

export default ShowAttachment;
