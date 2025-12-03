import { useState, useEffect } from "react";
import Webcam from "react-webcam";
import { IoMdClose } from "react-icons/io";
import { TbCapture } from "react-icons/tb";

const videoConstraints = {
  width: { ideal: 1280 },
  height: { ideal: 740 },
  facingMode: "environment",
  frameRate: { ideal: 30 },
};

type Props = {
  isWebcamActive: boolean;
  setIsWebcamActive: (item: boolean) => void;
  ref: React.RefObject<Webcam>;
  capturePhoto: () => void;
};

const Webcamera = ({
  isWebcamActive,
  setIsWebcamActive,
  ref,
  capturePhoto,
}: Props) => {
  const [isWebcamAvailable, setIsWebcamAvailable] = useState(false);

  useEffect(() => {
    const checkWebcamAvailability = async () => {
      try {
        await navigator.mediaDevices.getUserMedia({ video: true });
        setIsWebcamAvailable(true);
      } catch (error) {
        alert("Webcam is not available:");
        setIsWebcamAvailable(false);
      }
    };

    checkWebcamAvailability();
  }, []);

  const stopWebcam = () => {
    if (ref.current && ref.current.stream) {
      const tracks = ref.current.stream.getTracks();
      tracks.forEach((track) => track.stop());
    }
    setIsWebcamActive(!isWebcamActive);
  };

  // const onUserMedia = (e) => {
  //   console.log(e);
  // };

  return (
    <>
      {isWebcamAvailable && (
        <div className="absolute -top-4 left-0 w-full h-full">
          <div className="relative w-full h-full">
            <Webcam
              ref={ref}
              audio={true}
              screenshotFormat="image/jpeg"
              videoConstraints={videoConstraints}
              // onUserMedia={onUserMedia}
              className="w-full h-full object-cover" // Ensure full coverage
            />

            <button
              className="absolute bottom-5 left-1/2 -translate-x-1/2"
              onClick={capturePhoto}
            >
              <TbCapture color="white" size={45} />
            </button>
          </div>

          <button className="absolute top-2 right-2" onClick={stopWebcam}>
            <IoMdClose color="#d82b14" size={45} />
          </button>
        </div>
      )}
    </>
  );
};

export default Webcamera;
