import { useState, useEffect, useRef } from "react";

const useContextMenuLeft = () => {
  const contextMenuRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [clicked, setClicked] = useState(false);
  const [points, setPoints] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const clickOutsideContent = (e: any) => {
      if (e.target === contextMenuRef.current && setClicked) {
        setClicked(false);
      }
    };
    window.addEventListener("click", clickOutsideContent);
    return () => {
      window.removeEventListener("click", clickOutsideContent);
    };
  }, []);

  return {
    contextMenuRef,
    name,
    setName,
    clicked,
    setClicked,
    points,
    setPoints,
  };
};

export default useContextMenuLeft;
