import { Player } from "@lottiefiles/react-lottie-player";
import LoadingAnimation from "../../assets/animations/Loading.json";

const Loading = () => {
  return (
    <div className="h-screen flex flex-col md:flex-row justify-center space-y-10 md:space-y-0 md:space-x-16 items-center mx-5 md:mx-0 md:my-0">
      <Player
        autoplay
        loop
        src={LoadingAnimation}
        style={{ width: "500px" }}
        className="h-min"
      />
    </div>
  );
};

export default Loading;
