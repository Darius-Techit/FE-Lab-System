import { useState } from "react";
import Card from "../../components/common/Card";
import Typography from "../../components/common/Typography";

import { IUser } from "../../interface/User";
import UserManagementSearch from "../../components/SystemSetting/UserManagement/UserManagementSearch";
import UserManagementForm from "../../components/SystemSetting/UserManagement/UserManagementForm";
import {
  USER_MANAGEMENT_ACTIVE_SORT,
  USER_MANAGEMENT_TABLE,
} from "../../utils/contanst/UserManagement";
import UserManagementTable from "../../components/SystemSetting/UserManagement/UserManagementTable";

const UserManagement = () => {
  const [userData, setUserData] = useState<IUser | any>([]);
  const [page, setPage] = useState(1);
  const [getChooseRow, setGetChooseRow] = useState<IUser | any>({});
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [checkFunction, setCheckFunction] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeSort, setActiveSort] = useState(USER_MANAGEMENT_ACTIVE_SORT);

  return (
    <div>
      <Card>
        <Typography
          name={"User Management"}
          className={
            "text-2xl font-bold subpixel-antialiased tracking-wider mb-5"
          }
        />
        <UserManagementSearch
          page={page}
          setUserData={setUserData as any}
          setPage={setPage as any}
          activeSort={activeSort}
          setIsLoading={setIsLoading}
          refreshKey={refreshKey}
          setCheckFunction={setCheckFunction}
          modal={openModal}
          setModal={setOpenModal}
          data={getChooseRow}
          setRefreshKey={setRefreshKey}
        />

        <UserManagementTable
          header={USER_MANAGEMENT_TABLE}
          data={userData}
          page={page}
          setPage={setPage as any}
          getChooseRow={setGetChooseRow}
          activeSort={activeSort}
          setActiveSort={setActiveSort}
          isLoading={isLoading}
        />
      </Card>

      {openModal && (
        <UserManagementForm
          data={getChooseRow}
          setRefreshKey={setRefreshKey}
          openModal={openModal}
          setOpenModal={setOpenModal}
          checkFunction={checkFunction}
        />
      )}
    </div>
  );
};

export default UserManagement;
