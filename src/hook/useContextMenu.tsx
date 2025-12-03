import { useState, useEffect } from "react";

const useContextMenu = () => {
  const [name, setName] = useState("");
  const [clicked, setClicked] = useState(false);
  const [points, setPoints] = useState({
    x: 0,
    y: 0,
  });
  useEffect(() => {
    const handleClick = () => {
      setClicked(false);

      window.oncontextmenu = () => {
        return true;
      };

      // window.onclick = () => {
      //   return true;
      // };
    };

    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);
  return {
    name,
    setName,
    clicked,
    setClicked,
    points,
    setPoints,
  };
};

export default useContextMenu;
