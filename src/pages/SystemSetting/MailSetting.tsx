import { useState } from "react";
import { IMailSetting } from "../../utils/interface/MailSetting";
import {
  MAIL_SETTING_TABLE,
  MAIL_SETTING_ACTIVE_SORT,
} from "../../utils/contanst/MailSetting";

import Card from "../../components/common/Card";
import Typography from "../../components/common/Typography";
import MailSettingSearch from "../../components/SystemSetting/MailSetting/MailSettingSearch";
import MailSettingTable from "../../components/SystemSetting/MailSetting/MailSettingTable";
import MailSettingForm from "../../components/SystemSetting/MailSetting/MailSettingForm";

const MailSetting = () => {
  const [mailSettingData, setMailSettingData] = useState<IMailSetting | any>(
    []
  );
  const [page, setPage] = useState(1);
  const [getChooseRow, setGetChooseRow] = useState<IMailSetting | any>({});
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [checkFunction, setCheckFunction] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeSort, setActiveSort] = useState(MAIL_SETTING_ACTIVE_SORT);

  return (
    <Card>
      <Typography
        name={"Mail Setting"}
        className={
          "text-2xl font-bold subpixel-antialiased tracking-wider mb-5"
        }
      />

      <MailSettingSearch
        page={page}
        setMailSettingData={setMailSettingData as any}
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

      <MailSettingTable
        header={MAIL_SETTING_TABLE}
        data={mailSettingData}
        page={page}
        setPage={setPage as any}
        getChooseRow={setGetChooseRow}
        activeSort={activeSort}
        setActiveSort={setActiveSort}
        isLoading={isLoading}
      />

      {openModal && (
        <MailSettingForm
          data={getChooseRow}
          setRefreshKey={setRefreshKey}
          openModal={openModal}
          setOpenModal={setOpenModal}
          checkFunction={checkFunction}
        />
      )}
    </Card>
  );
};

export default MailSetting;
