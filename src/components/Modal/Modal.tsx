import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";

type Props = {
  alignModel: string;
  children: ReactNode;
  openModal: boolean;
  setOpenModal?: (open: boolean) => void;
  style?: CSSProperties;
  classNameRound?: string;
  classNameWidth?: string;
};

const Modal = ({
  alignModel,
  children,
  openModal,
  setOpenModal,
  classNameRound,
  style,
  classNameWidth,
}: Props) => {
  const [height, setHeight] = useState(window.innerHeight);
  const modalRef = useRef<HTMLDivElement>(null);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  useEffect(() => {
    const clickOutsideContent = (e: any) => {
      if (e.target === modalRef.current && setOpenModal) {
        setOpenModal(false);
      }
    };
    window.addEventListener("click", clickOutsideContent);
    return () => {
      window.removeEventListener("click", clickOutsideContent);
    };
  }, []);

  const updateDimensions = () => {
    setHeight(window.innerHeight);
  };
  useEffect(() => {
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const styles: React.CSSProperties = {
    ...style,
    ...(alignModel === "right" ? { height: `${height - 30}px` } : {}),
  };

  return (
    <div
      ref={modalRef}
      className={`${
        openModal ? "block " : "hidden "
      } transition-all ease-out duration-300 overflow-y-auto overflow-x-hidden fixed top-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%)] max-h-full bg-slate-700 bg-opacity-40 ${
        classNameRound ? classNameRound : "rounded-lg"
      } shadow`}
      onContextMenu={handleContextMenu}
    >
      <div
        className={`overflow-hidden ${
          alignModel === "center"
            ? `absolute top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 p-4 max-h-full ${
                classNameWidth ? classNameWidth : "w-full"
              }`
            : alignModel === "right"
            ? `absolute top-2/4 -translate-y-2/4 right-5 bg-white ${
                classNameWidth ? classNameWidth : "w-full"
              }`
            : ``
        }`}
        style={styles}
      >
        <div className={`relative w-full bg-white dark:bg-[#202940]`}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
