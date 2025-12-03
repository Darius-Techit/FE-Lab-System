import { ReactNode, useEffect } from "react";
import { setAppState } from "../../store/features/appStateSlice";
import { useAppDispatch } from "../../hook/useAppDispatch";

type Props = {
  state?: string;
  children: ReactNode;
};

const PageWrapper = (props: Props) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (props.state) {
      dispatch(setAppState(props.state));
    }
  }, [dispatch, props]);
  return <>{props.children}</>;
};

export default PageWrapper;
