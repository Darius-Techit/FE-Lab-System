import { Player } from "@lottiefiles/react-lottie-player";
import LoadingAnimation from "../../assets/animations/Loading.json";

const LoadingData = () => {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      <Player
        autoplay
        loop
        src={LoadingAnimation}
        style={{ width: "300px" }}
        className="h-min"
      />
    </div>
  );
};

export default LoadingData;
