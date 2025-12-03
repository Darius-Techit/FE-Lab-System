import Button from "../components/common/Button";
import Input from "../components/common/Input";
import loginIcon from "../assets/images/login-icon.png";

import * as Yup from "yup";
import { useFormik } from "formik";
import { useAppDispatch } from "../hook/useAppDispatch";
import {
  setLoadingPage,
  setReloadRoute,
} from "../store/features/appStateSlice";
import { login } from "../store/features/auth/action";

import { Toast } from "../utils/helper/Toasts";

const Login = () => {
  const dispatch = useAppDispatch();

  const validationSchema = Yup.object().shape({
    userid: Yup.string().required("Please do not leave it blank!"),
    password: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      userid: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (data) => {
      const { userid, password } = data;
      const resultAction = await dispatch(login({ userid, password }));

      if (login.fulfilled.match(resultAction)) {
        dispatch(setReloadRoute(true));
        dispatch(setLoadingPage(true));
      } else {
        Toast.fire({
          icon: "error",
          title: resultAction?.payload?.errorMessage,
        });
      }
    },
  });

  return (
    <>
      <section className="min-w-[900px] lg:min-w-full bg-white box-content shadow-lg shadow-indigo-500/10 dark:bg-[#202940] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="grid grid-cols-2 md:grid-cols-1">
          <div className="bg-[#f8f2f0] p-28 md:p-12">
            <img
              src={loginIcon}
              alt="login-icon"
              className="block m-auto w-full md:w-48 object-contain"
            />
          </div>
          <div className="py-24 md:py-8 px-10">
            <h1 className="text-4xl tracking-wide text-black font-bold dark:text-[#264dc3]">
              Login
            </h1>
            <h4>Welcome back! Please enter your login lab system</h4>
            <form
              className="relative mt-3 grid grid-cols-1 gap-3"
              onSubmit={formik.handleSubmit}
            >
              <div>
                <Input
                  label={"Account (ERP)"}
                  type="text"
                  name="userid"
                  value={formik.values.userid}
                  onChange={formik.handleChange}
                  helperText={
                    formik.errors.userid && formik.touched.userid
                      ? formik.errors.userid
                      : null
                  }
                  classNameLabel={"mb-2 tracking-wide"}
                  customClassNameInput={"dark:bg-[#202940] dark:text-white"}
                />
              </div>
              <div>
                <Input
                  label={"Password (ERP)"}
                  type="password"
                  name="password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  helperText={
                    formik.errors.password && formik.touched.password
                      ? formik.errors.password
                      : null
                  }
                  classNameLabel={"mb-2 tracking-wide"}
                  customClassNameInput={"dark:bg-[#202940] dark:text-white"}
                />
              </div>
              <Button
                label={"Login"}
                type="submit"
                className={`bg-gradient-to-r from-[#3b7bf3] to-[#1e55db] mt-3`}
              />
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Login;
